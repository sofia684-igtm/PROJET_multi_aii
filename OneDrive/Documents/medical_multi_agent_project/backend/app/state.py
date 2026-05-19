from typing import Literal, TypedDict


class MedicalState(TypedDict, total=False):
    patient_case: str
    messages: list[str]
    next: Literal["diagnostic_agent", "physician_review", "report_agent", "FINISH"]
    question_count: int
    current_question: str
    patient_answers: list[str]
    diagnostic_summary: str
    interim_care: str
    physician_treatment: str
    final_report: str
    waiting_for_patient: bool
    waiting_for_physician: bool
