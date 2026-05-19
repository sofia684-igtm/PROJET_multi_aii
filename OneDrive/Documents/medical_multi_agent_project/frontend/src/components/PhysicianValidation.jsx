import React, { useState } from 'react';
import { ClipboardCheck, ShieldCheck } from 'lucide-react';

export default function PhysicianValidation({ onValidate }) {
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onValidate(notes || "Dossier validé sans annotations complémentaires. Protocole d'orientation standard approuvé.");
  };

  return (
    <div className="relative group overflow-hidden rounded-3xl p-1">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-rfrom-purple-300 via-fuchsia-200 to-orange-200 rounded-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
      
      <div className="relative bg-[#0A0A0A] dark:bg-[#050505] text-white rounded-[22px] p-6 md:p-8 border border-white/10 shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <ShieldCheck className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-indigo-100">
                Supervision Médicale
              </h3>
              <p className="text-[11px] text-indigo-200/60 font-medium mt-0.5">
                Validation obligatoire du dossier
              </p>
            </div>
          </div>
          
          <div className="space-y-2">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Confirme l'orientation. À surveiller de près. Prescrire paracétamol si EVA > 5..."
              className="w-full h-24 p-4 text-sm bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-indigo-400 focus:bg-white/10 placeholder-indigo-200/30 text-white transition-all resize-none shadow-inner"
            />
          </div>
          
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 bg-white hover:bg-indigo-50 text-indigo-900 text-xs font-bold px-5 py-3 rounded-xl transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <ClipboardCheck className="h-4 w-4" />
              Signer & Clôturer le Rapport
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}