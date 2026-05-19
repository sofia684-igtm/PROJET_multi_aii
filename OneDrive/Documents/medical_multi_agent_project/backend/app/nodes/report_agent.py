def report_agent(state):
    report = f"""
# Rapport final d'orientation clinique

## Cas initial patient
{state.get("patient_case", "Non renseigné")}

## Synthèse clinique préliminaire
{state.get("diagnostic_summary", "Non disponible")}

## Recommandation intermédiaire
{state.get("interim_care", "Non disponible")}

## Revue du médecin traitant
{state.get("physician_treatment", "Non renseignée")}

## Mention éthique obligatoire
Ce système ne remplace pas une consultation médicale.
""".strip()

    return {
        "final_report": report,
        "next": "FINISH",
    }
