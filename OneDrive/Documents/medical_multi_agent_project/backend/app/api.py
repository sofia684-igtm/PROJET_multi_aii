from uuid import uuid4

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from app.graph import graph

app = FastAPI(title="Système multi-agents médical avec LangGraph")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
SESSIONS: dict[str, dict] = {}


class StartConsultationRequest(BaseModel):
    patient_case: str


class ResumeConsultationRequest(BaseModel):
    thread_id: str
    patient_answer: str | None = None
    physician_treatment: str | None = None


@app.post("/sessions/start")
def start_session():
    thread_id = str(uuid4())
    SESSIONS[thread_id] = {
        "thread_id": thread_id,
        "status": "created",
    }
    return {"thread_id": thread_id, "status": "created"}


@app.post("/consultation/start")
def start_consultation(payload: StartConsultationRequest):
    thread_id = str(uuid4())
    initial_state = {
        "patient_case": payload.patient_case,
        "messages": [],
        "question_count": 0,
        "patient_answers": [],
        "waiting_for_patient": False,
        "waiting_for_physician": False,
    }

    state = graph.invoke(initial_state)
    state["thread_id"] = thread_id
    state["status"] = "waiting_for_patient" if state.get("waiting_for_patient") else "running"
    SESSIONS[thread_id] = state
    return state


@app.post("/consultation/resume")
def resume_consultation(payload: ResumeConsultationRequest):
    state = SESSIONS.get(payload.thread_id)
    if not state:
        raise HTTPException(status_code=404, detail="Consultation introuvable")

    if state.get("waiting_for_patient"):
        if not payload.patient_answer:
            raise HTTPException(status_code=400, detail="Réponse patient requise")
        answers = state.get("patient_answers", []) + [payload.patient_answer]
        state.update({
            "patient_answers": answers,
            "question_count": state.get("question_count", 0) + 1,
            "waiting_for_patient": False,
        })
    elif state.get("waiting_for_physician"):
        if not payload.physician_treatment:
            raise HTTPException(status_code=400, detail="Traitement/conduite médecin requis")
        state.update({
            "physician_treatment": payload.physician_treatment,
            "waiting_for_physician": False,
        })
    else:
        raise HTTPException(status_code=400, detail="Aucune interruption à reprendre")

    new_state = graph.invoke(state)
    new_state["thread_id"] = payload.thread_id

    if new_state.get("waiting_for_patient"):
        new_state["status"] = "waiting_for_patient"
    elif new_state.get("waiting_for_physician"):
        new_state["status"] = "waiting_for_physician"
    elif new_state.get("final_report"):
        new_state["status"] = "completed"
    else:
        new_state["status"] = "running"

    SESSIONS[payload.thread_id] = new_state
    return new_state


@app.get("/consultation/{thread_id}")
def get_consultation(thread_id: str):
    state = SESSIONS.get(thread_id)
    if not state:
        raise HTTPException(status_code=404, detail="Consultation introuvable")
    return state


@app.get("/consultation/{thread_id}/report")
def get_report(thread_id: str):
    state = SESSIONS.get(thread_id)
    if not state:
        raise HTTPException(status_code=404, detail="Consultation introuvable")
    if not state.get("final_report"):
        raise HTTPException(status_code=404, detail="Rapport final pas encore disponible")
    return {"thread_id": thread_id, "final_report": state["final_report"]}
