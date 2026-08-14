import React from 'react';
import SettingsForm from './components/SettingsForm';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">FE-03: AI-assisted Workflow Drill</h1>
          <p className="text-slate-400">Round 1 Implementation (Vague Prompt)</p>
        </header>
        <SettingsForm />
      </div>
    </main>
  );
}
