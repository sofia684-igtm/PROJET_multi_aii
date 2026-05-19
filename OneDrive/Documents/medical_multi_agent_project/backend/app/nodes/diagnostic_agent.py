from app.tools.care_tools import recommend_interim_care
from app.llm import llm


def diagnostic_agent(state):

    question_count = state.get("question_count", 0)
    patient_answers = state.get("patient_answers", [])

    # POSER LES 5 QUESTIONS
    if question_count < 5:

        prompt = f"""
Tu es un agent médical spécialisé.

Tu dois poser UNE seule question clinique pertinente
et concise au patient.

Cas patient :
{state.get("patient_case")}

Réponses précédentes :
{patient_answers}

Pose uniquement la prochaine question.
"""

        response = llm.invoke(prompt)

        question = response.content

        return {
            "current_question": question,
            "messages": state.get("messages", []) + [question],
            "waiting_for_patient": True,
            "question_count": question_count,
            "next": "FINISH",
        }

    # APRÈS LES 5 QUESTIONS
    patient_case = state.get("patient_case", "")

    answers_text = "\n".join(
        f"- {answer}" for answer in patient_answers
    )

    diagnostic_summary = f"""
Synthèse clinique préliminaire :

Cas initial :
{patient_case}

Réponses patient :
{answers_text}

Orientation clinique préliminaire :
Les informations recueillies permettent une première analyse prudente.
Cette synthèse ne constitue pas un diagnostic définitif.
""".strip()

    interim_care = recommend_interim_care(
        patient_case,
        patient_answers
    )

    return {
        "diagnostic_summary": diagnostic_summary,
        "interim_care": interim_care,
        "current_question": None,
        "waiting_for_patient": False,
        "next": "physician_review",
    }