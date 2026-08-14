import React from 'react';
import SettingsForm from './components/SettingsForm';
import { Sparkles, CheckCircle } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 relative overflow-hidden">
      {/* Dynamic Mesh & Glow Backgrounds */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={14} />
            Round 2: Precise Prompt Workflow
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            AI-Assisted Workflow Drill
          </h1>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            Demonstrating structured prompting with Zod schema validation, ARIA accessibility, error boundaries, and full Vitest verification.
          </p>
        </header>

        <SettingsForm />
      </div>
    </main>
  );
}
