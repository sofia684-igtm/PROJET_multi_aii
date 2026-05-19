import React from 'react';
import { Layers, HelpCircle, CheckSquare, Loader2 } from 'lucide-react';

export default function AgentTimeline({ activeAgent, loading }) {
  const agents = [
    { id: 'coordinator', label: 'Agent Coordinateur', desc: 'Qualification & Tri initial', icon: Layers },
    { id: 'specialist', label: 'Agent Spécialiste', desc: 'Analyse différentielle cognitive', icon: HelpCircle },
    { id: 'validator', label: 'Validation Clinique', desc: 'Avis du médecin signataire', icon: CheckSquare },
  ];

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 h-full flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-blue-500/5 dark:bg-blue-400/5 rounded-full blur-2xl"></div>

      <div className="flex items-center gap-2 mb-8">
        <Layers className="h-4 w-4 text-blue-500" />
        <h3 className="text-[10px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">
          Pipeline d'Exécution
        </h3>
      </div>
      
      <div className="space-y-8 relative before:absolute before:left-[21px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 dark:before:bg-white/5 flex-1 mt-2">
        {agents.map((agent, idx) => {
          const isSelected = activeAgent === agent.id;
          const Icon = agent.icon;
          const isPast = agents.findIndex(a => a.id === activeAgent) > idx;
          
          return (
            <div key={agent.id} className={`flex items-start gap-5 relative transition-all duration-500 ${isSelected ? 'opacity-100 scale-100' : 'opacity-40 scale-95'}`}>
              
              <div className="relative">
                {/* Ligne active */}
                {isSelected && (
                  <div className="absolute -top-8 -bottom-8 left-[21px] w-[2px] bg-gradient-to-b from-transparent via-blue-500 to-transparent opacity-50"></div>
                )}
                
                <div className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 z-10 relative transition-all duration-500 ${
                  isSelected 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 border border-blue-400/20' 
                    : isPast 
                      ? 'bg-slate-800 dark:bg-white text-white dark:text-slate-900 border border-transparent'
                      : 'bg-slate-100 dark:bg-[#0A0A0A] text-slate-400 dark:text-slate-600 border border-slate-200 dark:border-white/10'
                }`}>
                  {isSelected && loading && agent.id !== 'validator' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>
                
                {/* Glow effect on selected */}
                {isSelected && (
                  <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-md opacity-40 animate-pulse -z-10"></div>
                )}
              </div>

              <div className="pt-2.5">
                <h4 className={`text-sm font-bold transition-colors ${isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  {agent.label}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-1">
                  {agent.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}