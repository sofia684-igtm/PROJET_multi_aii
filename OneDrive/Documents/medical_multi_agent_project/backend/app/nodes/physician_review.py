def physician_review(state):
    return {
        "waiting_for_physician": True,
        "next": "FINISH",
    }
