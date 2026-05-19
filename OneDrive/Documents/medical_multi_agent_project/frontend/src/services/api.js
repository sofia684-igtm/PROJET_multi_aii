import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const medicalApi = {

  startConsultation: async (patient_case) => {
    const response = await api.post("/consultation/start", {
      patient_case,
    });

    return response.data;
  },

  resumeConsultation: async (
  threadId,
  responseText = "",
  physicianTreatment = ""
) => {

  const response = await api.post(
    "/consultation/resume",
    {
      thread_id: threadId,
      patient_answer: responseText,
      physician_treatment: physicianTreatment
    }
  );

  return response.data;
},

  getReport: async (thread_id) => {
    const response = await api.get(
      `/consultation/${thread_id}/report`
    );

    return response.data;
  },
};