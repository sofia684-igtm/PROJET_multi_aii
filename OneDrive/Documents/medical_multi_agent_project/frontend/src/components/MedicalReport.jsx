import React from 'react';

export default function MedicalReport({ data, onReset }) {

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Rapport Médical Final
      </h1>

      <div className="space-y-4">

        <div>
          <h2 className="font-semibold text-lg mb-2">
            Rapport généré :
          </h2>

         <div className="space-y-6">

  <div className="p-5 rounded-2xl bg-slate-50 border">
    <h2 className="text-xl font-bold mb-3">
      Rapport Clinique
    </h2>

    <p className="whitespace-pre-wrap leading-relaxed text-slate-700">
      {data.final_report}
    </p>
  </div>

</div>
        </div>

      </div>

      <button
        onClick={onReset}
        className="mt-8 px-5 py-3 bg-blue-600 text-white rounded-xl"
      >
        Nouvelle Consultation
      </button>

    </div>
  );
}