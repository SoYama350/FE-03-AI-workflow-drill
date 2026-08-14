import React, { useState } from 'react';

export default function SettingsForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple naive validation
    if (!name) {
      setError('Name is required');
      return;
    }
    // AI mistake: naive email check that accepts invalid emails like 'user@com' or 'a@b'
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setSuccess(true);
  };

  return (
    <div className="p-6 bg-slate-900 rounded-xl max-w-md mx-auto text-white">
      <h2 className="text-xl font-bold mb-4">User Settings</h2>
      
      {error && <div className="p-2 mb-4 bg-red-500/20 text-red-400 text-sm rounded">{error}</div>}
      {success && <div className="p-2 mb-4 bg-green-500/20 text-green-400 text-sm rounded">Settings saved successfully!</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 bg-slate-800 border border-slate-700 rounded"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 bg-slate-800 border border-slate-700 rounded"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-2 bg-slate-800 border border-slate-700 rounded"
            placeholder="Short bio..."
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
