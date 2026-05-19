import React from 'react';
import { LayoutDashboard, History, Settings, LogOut, Sun, Moon, Plus } from 'lucide-react';

export default function Sidebar({ darkMode, setDarkMode, onNewClick }) {
  return (
    <aside className="w-64 border-r border-slate-200/50 dark:border-white/5 bg-[#FAFAFA] dark:bg-[#0A0A0A] hidden md:flex flex-col justify-between shrink-0 z-50">
      <div className="p-5 space-y-8">

        {/* Brand */}
        <div className="flex items-center gap-3 px-1">

          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-400 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-fuchsia-500/20 ring-1 ring-white/10">
            M
          </div>

          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-sm text-slate-900 dark:text-white leading-tight">
              MediAgents
            </span>

            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Enterprise v1.0
            </span>
          </div>
        </div>

        <div className="space-y-4">

          <button
            onClick={onNewClick}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 hover:from-violet-700 hover:via-fuchsia-600 hover:to-amber-500 text-white rounded-xl text-sm font-medium shadow-md shadow-fuchsia-500/10 transition-all active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvelle Session</span>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1">

            <a
              href="#"
              className="group flex items-center gap-3 px-3 py-2 text-sm font-medium bg-slate-200/50 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl transition-all"
            >
              <LayoutDashboard className="h-4 w-4 text-fuchsia-500 dark:text-amber-300" />
              Dashboard
            </a>

            <a
              href="#"
              className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white rounded-xl transition-all"
            >
              <History className="h-4 w-4 text-slate-400 group-hover:text-fuchsia-500 dark:group-hover:text-amber-300 transition-colors" />
              Historique
            </a>

            <a
              href="#"
              className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/30 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white rounded-xl transition-all"
            >
              <Settings className="h-4 w-4 text-slate-400 group-hover:text-fuchsia-500 dark:group-hover:text-amber-300 transition-colors" />
              Paramètres
            </a>

          </nav>
        </div>
      </div>

      {/* Footer / Dark Mode Toggle */}
      <div className="p-5 space-y-4 border-t border-slate-200/50 dark:border-white/5">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5 rounded-xl transition-all"
        >
          <span className="flex items-center gap-2.5 font-medium">

            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-fuchsia-500" />
            )}

            Apparence
          </span>

          <span className="text-[10px] uppercase font-bold tracking-wider text-fuchsia-500 bg-fuchsia-50 dark:bg-white/10 px-2 py-0.5 rounded-md">
            {darkMode ? 'Clair' : 'Sombre'}
          </span>
        </button>

        <div className="flex items-center gap-3 px-2 pt-2">

          <div className="relative">

            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-400 to-amber-300 flex items-center justify-center font-bold text-white text-xs border border-white dark:border-slate-600 shadow-sm">
              DR
            </div>

            <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-[#FAFAFA] dark:border-[#0A0A0A]"></div>
          </div>

          <div className="flex-1 min-w-0">

            <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
              Dr.HAZIME Sofia
            </p>

            <p className="text-[10px] text-slate-500 font-medium truncate">
              Médecin Référent
            </p>

          </div>
        </div>
      </div>
    </aside>
  );
}