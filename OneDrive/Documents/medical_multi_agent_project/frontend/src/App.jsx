import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Sparkles, Send,
  ShieldAlert, ChevronRight,
  Moon, Sun
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import StatusBadge from './components/StatusBadge';
import ConsultationChat from './components/ConsultationChat';
import PhysicianValidation from './components/PhysicianValidation';
import MedicalReport from './components/MedicalReport';
import AgentTimeline from './components/AgentTimeline';

import { medicalApi } from './services/api';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [step, setStep] = useState('welcome');

  const [threadId, setThreadId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [complaint, setComplaint] = useState('');

  const [messages, setMessages] = useState([]);

  const [currentStatus, setCurrentStatus] = useState('En cours');

  const [waitingForPhysician, setWaitingForPhysician] = useState(false);

  const [reportData, setReportData] = useState(null);

  const [activeAgent, setActiveAgent] = useState('coordinator');

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // =========================
  // START CONSULTATION
  // =========================

  const handleStart = async (e) => {
    e.preventDefault();

    if (!complaint.trim()) return;

    setLoading(true);

    setStep('consultation');

    setMessages([
      {
        role: 'user',
        content: complaint,
        timestamp: new Date().toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    ]);

    try {
      const data = await medicalApi.startConsultation(complaint);

      setThreadId(data.thread_id);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          agentName: 'Agent Clinique',
          content: data.current_question,
          timestamp: new Date().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
          })
        }
      ]);

      setCurrentStatus('Attente patient');

      setLoading(false);
    } catch (error) {
      console.error(error);

      setLoading(false);
    }
  };

  // =========================
  // SEND ANSWER
  // =========================

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: text,
        timestamp: new Date().toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    ]);

    setLoading(true);

    try {
      const data = await medicalApi.resumeConsultation(
        threadId,
        text
      );

      // Nouvelle question
      if (data.current_question) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            agentName: 'Agent Clinique',
            content: data.current_question,
            timestamp: new Date().toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit'
            })
          }
        ]);

        setCurrentStatus('Attente patient');
      }

      // Fin questions -> médecin
      else {
        setWaitingForPhysician(true);

        setMessages((prev) => [
          ...prev,
          {
            role: 'system',
            agentName: 'Système',
            content:
              'Validation médicale requise avant génération du rapport final.',
            timestamp: new Date().toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit'
            })
          }
        ]);

        setCurrentStatus('Attente médecin');
      }

      setLoading(false);
    } catch (error) {
      console.error(error);

      setLoading(false);
    }
  };

  // =========================
  // PHYSICIAN VALIDATION
  // =========================

  const handlePhysicianValidate = async (physicianNotes) => {
    setLoading(true);

    try {
      await medicalApi.resumeConsultation(
        threadId,
        '',
        physicianNotes
      );

      const report = await medicalApi.getReport(threadId);

      setReportData(report);

      setCurrentStatus('Terminée');

      setWaitingForPhysician(false);

      setStep('report');

      setLoading(false);
    } catch (error) {
      console.error(error);

      setLoading(false);
    }
  };

  // =========================
  // RESET
  // =========================

  const resetConsultation = () => {
    setStep('welcome');

    setComplaint('');

    setMessages([]);

    setReportData(null);

    setWaitingForPhysician(false);

    setCurrentStatus('En cours');

    setActiveAgent('coordinator');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#FAFAFA] dark:bg-[#0A0A0A] text-slate-900 dark:text-slate-50 transition-colors duration-500 font-sans">

      {/* SIDEBAR */}
      <Sidebar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onNewClick={resetConsultation}
        step={step}
      />

      {/* MAIN */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">

        {/* HEADER */}
        <header className="h-16 border-b border-slate-200/50 dark:border-white/5 px-6 flex items-center justify-between glass z-40">

          <div className="flex items-center gap-4">

            <div className="p-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 text-blue-600 rounded-xl border border-blue-500/20">
              <Activity className="h-4 w-4 animate-pulse" />
            </div>

            <div>
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-slate-400 block leading-none mb-1">
                LangGraph Clinique
              </span>

              <h1 className="text-sm font-semibold flex items-center gap-2">
                Session IA Multi-Agents
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">

            {step !== 'welcome' && (
              <StatusBadge status={currentStatus} />
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">

          <div className="max-w-6xl mx-auto w-full h-full flex flex-col">

            <AnimatePresence mode="wait">

              {/* WELCOME */}
              {step === 'welcome' && (

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="my-auto space-y-12 py-8"
                >

                  <div className="text-center space-y-6 max-w-3xl mx-auto">

                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-slate-600 text-xs font-medium rounded-full border shadow-sm">
                      <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                      <span>Architecture Cognitive LangGraph</span>
                    </div>

                    <h2 className="text-5xl md:text-6xl font-black tracking-tight">
                      Diagnostic d'Orientation
                      <br />

                      <span className="bg-gradient-to-r from-violet-400 via-pink-300 to-amber-300 bg-clip-text text-transparent">
                        Multi-Agents
                      </span>
                    </h2>

                    <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
                      Optimisez la prise en charge clinique grâce au chaînage d'agents autonomes spécialisés.
                    </p>
                  </div>

                  {/* INPUT */}
                  <div className="glass-card rounded-3xl overflow-hidden max-w-3xl mx-auto">

                    <form onSubmit={handleStart} className="p-1">

                      <div className="bg-white dark:bg-[#0A0A0A] rounded-[22px] p-6 md:p-8 space-y-6">

                        <div className="flex items-center justify-between mb-2">

                          <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Saisie Initiale du Cas Clinique
                          </label>

                          <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full">
                            <ShieldAlert className="h-3 w-3 text-emerald-500" />
                            E2E Encrypted
                          </span>
                        </div>

                        <textarea
                          value={complaint}
                          onChange={(e) => setComplaint(e.target.value)}
                          placeholder="Décrivez les symptômes du patient..."
                          className="w-full h-44 p-5 rounded-xl border bg-slate-50 resize-none"
                        />

                        <div className="flex justify-end">

                          <button
                            type="submit"
                            disabled={!complaint.trim() || loading}
                            className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-6 py-3.5 rounded-xl"
                          >
                            Démarrer l'Analyse
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}

              {/* CONSULTATION */}
              {step === 'consultation' && (

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 h-full"
                >

                  <div className="lg:col-span-1">
                    <AgentTimeline
                      activeAgent={activeAgent}
                      loading={loading}
                    />
                  </div>

                  <div className="lg:col-span-3 flex flex-col gap-5 h-full">

                    <div className="flex-1 glass-card rounded-2xl flex flex-col h-[600px] overflow-hidden">

                      <ConsultationChat
                        messages={messages}
                        loading={loading}
                        chatEndRef={chatEndRef}
                      />

                      {!waitingForPhysician && (

                        <div className="p-4 border-t bg-white/50">

                          <div className="relative flex items-center">

                            <input
                              type="text"
                              disabled={loading}
                              placeholder="Répondez à la question..."
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleSendMessage(e.target.value);

                                  e.target.value = '';
                                }
                              }}
                              className="w-full pl-5 pr-14 py-4 rounded-xl border bg-white dark:bg-[#111111] text-slate-900 dark:text-white placeholder:text-slate-400"
                            />

                            <button className="absolute right-2 p-2.5 bg-blue-600 text-white rounded-lg">
                              <Send className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {waitingForPhysician && (
                      <PhysicianValidation
                        onValidate={handlePhysicianValidate}
                      />
                    )}
                  </div>
                </motion.div>
              )}

              {/* REPORT */}
              {step === 'report' && reportData && (

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full max-w-4xl mx-auto py-4"
                >

                  <MedicalReport
                    data={reportData}
                    onReset={resetConsultation}
                  />
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
medicalApi.startConsultation()
medicalApi.resumeConsultation()
medicalApi.getReport()