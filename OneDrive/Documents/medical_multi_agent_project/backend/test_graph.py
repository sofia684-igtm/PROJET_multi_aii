from app.graph import graph

state = {
    "patient_case": "Patient avec toux et fatigue depuis deux jours.",
    "messages": [],
    "question_count": 0,
    "patient_answers": [],
    "waiting_for_patient": False,
    "waiting_for_physician": False,
}

while True:
    state = graph.invoke(state)

    if state.get("waiting_for_patient"):
        print("Question:", state["current_question"])
        state["patient_answers"] = state.get("patient_answers", []) + ["Réponse de test"]
        state["question_count"] = state.get("question_count", 0) + 1
        state["waiting_for_patient"] = False
        continue

    if state.get("waiting_for_physician"):
        print("Synthèse:", state.get("diagnostic_summary"))
        print("Recommandation:", state.get("interim_care"))
        state["physician_treatment"] = "Repos, hydratation et surveillance pendant 48h. Consultation si aggravation."
        state["waiting_for_physician"] = False
        continue

    if state.get("final_report"):
        print(state["final_report"])
        break
