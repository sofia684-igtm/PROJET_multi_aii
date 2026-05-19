QUESTIONS = [
    "Depuis quand avez-vous les symptômes ?",
    "Avez-vous de la fièvre ? Si oui, quelle température approximative ?",
    "Avez-vous une douleur, une gêne respiratoire ou une fatigue importante ?",
    "Prenez-vous actuellement des médicaments ?",
    "Avez-vous des antécédents médicaux ou des allergies connus ?",
]


def ask_patient(question_count: int) -> str:
    """Return the next patient question."""
    if question_count < len(QUESTIONS):
        return QUESTIONS[question_count]
    return ""
