def supervisor(state):
    if state.get("waiting_for_patient"):
        return {"next": "FINISH"}

    if state.get("waiting_for_physician"):
        return {"next": "FINISH"}

    if state.get("question_count", 0) < 5 or not state.get("diagnostic_summary"):
        return {"next": "diagnostic_agent"}

    if not state.get("physician_treatment"):
        return {"next": "physician_review"}

    if not state.get("final_report"):
        return {"next": "report_agent"}

    return {"next": "FINISH"}
