def recommend_interim_care(patient_case: str, answers: list[str]) -> str:
    text = " ".join([patient_case] + answers).lower()
    red_flags = ["difficulté respiratoire", "douleur thoracique", "sang", "confusion", "perte de connaissance", "fièvre élevée"]

    if any(flag in text for flag in red_flags):
        return (
            "Recommandation intermédiaire prudente : présence possible de signes d'alerte. "
            "Une consultation médicale rapide est recommandée. En cas d'aggravation ou de détresse, "
            "contacter les urgences."
        )

    return (
        "Recommandation intermédiaire générale : repos, hydratation, surveillance de l'évolution des symptômes. "
        "Consulter rapidement en cas d'aggravation, de fièvre persistante, de douleur importante ou de gêne respiratoire."
    )
