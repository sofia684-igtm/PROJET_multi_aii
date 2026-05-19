from fastapi import FastAPI

app = FastAPI()

@app.get("/care-advice")
def get_care_advice():

    return {
        "advice": [
            "Repos",
            "Hydratation",
            "Surveillance des symptômes",
            "Consulter rapidement en cas d’aggravation"
        ]
    }