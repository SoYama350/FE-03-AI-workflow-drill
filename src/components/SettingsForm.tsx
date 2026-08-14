import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { settingsSchema, SettingsFormData } from '../schemas/settingsSchema';
import { User, Mail, Shield, Moon, Sun, Monitor, CheckCircle2, AlertCircle, RefreshCw, Key } from 'lucide-react';

interface SettingsFormProps {
  onSaveSuccess?: (data: SettingsFormData) => void;
  initialValues?: Partial<SettingsFormData>;
}

const defaultFormValues: SettingsFormData = {
  fullName: 'Jane Doe',
  email: 'jane.doe@example.com',
  bio: 'Frontend AI Specialist building robust web applications.',
  theme: 'dark',
  emailNotifications: true,
  securityAlerts: true,
  apiKey: '',
};

export default function SettingsForm({ onSaveSuccess, initialValues }: SettingsFormProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverErrorMessage, setServerErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isValid },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    mode: 'onTouched',
    defaultValues: { ...defaultFormValues, ...initialValues },
  });

  const bioValue = watch('bio') || '';
  const currentTheme = watch('theme');

  const onSubmit = async (data: SettingsFormData) => {
    setSubmitStatus('submitting');
    setServerErrorMessage(null);

    try {
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitStatus('success');
      if (onSaveSuccess) {
        onSaveSuccess(data);
      }
      reset(data); // Re-base dirty check to newly saved data
    } catch {
      setSubmitStatus('error');
      setServerErrorMessage('Failed to save settings. Please try again.');
    }
  };

  const handleReset = () => {
    reset(defaultFormValues);
    setSubmitStatus('idle');
    setServerErrorMessage(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto font-sans">
      <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
        {/* Ambient Top Shimmer */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500" />

        {/* Form Title Header */}
        <div className="mb-8 flex items-center justify-between border-b border-slate-800/80 pb-5">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <User className="text-indigo-400" size={24} />
              Account Settings
            </h2>
            <p className="text-slate-400 text-sm mt-1">Manage your profile details, theme preferences, and security options.</p>
          </div>
          {isDirty && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Unsaved Changes
            </span>
          )}
        </div>

        {/* Global Feedback Status Alerts */}
        {submitStatus === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 p-4 bg-emerald-950/60 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-300 text-sm animate-fadeIn"
          >
            <CheckCircle2 size={20} className="shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold">Settings updated successfully!</p>
              <p className="text-emerald-400/80 text-xs mt-0.5">Your account profile and security preferences have been saved.</p>
            </div>
          </div>
        )}

        {serverErrorMessage && (
          <div
            role="alert"
            className="mb-6 p-4 bg-rose-950/60 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-300 text-sm"
          >
            <AlertCircle size={20} className="shrink-0 text-rose-400" />
            <div>
              <p className="font-semibold">Save Failed</p>
              <p className="text-rose-400/80 text-xs mt-0.5">{serverErrorMessage}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          {/* SECTION 1: Profile Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Profile Information</h3>

            {/* Full Name Field */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-200 mb-1.5">
                Full Name <span className="text-rose-400" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <input
                  id="fullName"
                  type="text"
                  {...register('fullName')}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  className={`w-full bg-slate-900/90 border ${
                    errors.fullName ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700/80 focus:ring-indigo-500'
                  } rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all`}
                  placeholder="Jane Doe"
                />
              </div>
              {errors.fullName && (
                <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email Address Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-1.5">
                Email Address <span className="text-rose-400" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`w-full bg-slate-900/90 border ${
                    errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700/80 focus:ring-indigo-500'
                  } rounded-xl py-2.5 pl-10 pr-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all`}
                  placeholder="jane.doe@example.com"
                />
              </div>
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Bio Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="bio" className="block text-sm font-medium text-slate-200">
                  Bio / Summary
                </label>
                <span className={`text-xs ${bioValue.length > 200 ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
                  {bioValue.length} / 200
                </span>
              </div>
              <textarea
                id="bio"
                rows={3}
                {...register('bio')}
                aria-invalid={!!errors.bio}
                aria-describedby={errors.bio ? 'bio-error' : undefined}
                className={`w-full bg-slate-900/90 border ${
                  errors.bio ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700/80 focus:ring-indigo-500'
                } rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all resize-none`}
                placeholder="Tell us briefly about your engineering background..."
              />
              {errors.bio && (
                <p id="bio-error" role="alert" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.bio.message}
                </p>
              )}
            </div>
          </div>

          <hr className="border-slate-800/80" />

          {/* SECTION 2: Appearance & Preferences */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Appearance & Preferences</h3>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-slate-200">Interface Theme</legend>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'light', label: 'Light', icon: Sun },
                  { value: 'dark', label: 'Dark', icon: Moon },
                  { value: 'system', label: 'System', icon: Monitor },
                ].map(({ value, label, icon: Icon }) => (
                  <label
                    key={value}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                      currentTheme === value
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                        : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      value={value}
                      {...register('theme')}
                      className="sr-only"
                    />
                    <Icon size={18} />
                    <span className="text-sm font-medium">{label}</span>
                  </label>
                ))}
              </div>
              {errors.theme && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.theme.message}
                </p>
              )}
            </fieldset>

            {/* Notification Checkboxes */}
            <div className="space-y-3 pt-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('emailNotifications')}
                  className="w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-900"
                />
                <span className="text-sm text-slate-300">Receive email summaries for system updates</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('securityAlerts')}
                  className="w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-900"
                />
                <span className="text-sm text-slate-300">Enable real-time security alert notifications</span>
              </label>
            </div>
          </div>

          <hr className="border-slate-800/80" />

          {/* SECTION 3: API & Security */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <Shield size={16} />
              API Security Keys
            </h3>

            <div>
              <label htmlFor="apiKey" className="block text-sm font-medium text-slate-200 mb-1.5">
                Secret API Access Key <span className="text-slate-500 text-xs font-normal">(Optional, sk-...)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Key size={18} />
                </div>
                <input
                  id="apiKey"
                  type="password"
                  {...register('apiKey')}
                  aria-invalid={!!errors.apiKey}
                  aria-describedby={errors.apiKey ? 'apiKey-error' : undefined}
                  className={`w-full bg-slate-900/90 border ${
                    errors.apiKey ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700/80 focus:ring-indigo-500'
                  } rounded-xl py-2.5 pl-10 pr-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all font-mono text-sm`}
                  placeholder="sk-a1b2c3d4e5f6g7h8i9j0k1l2"
                />
              </div>
              {errors.apiKey && (
                <p id="apiKey-error" role="alert" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.apiKey.message}
                </p>
              )}
            </div>
          </div>

          {/* Form Action Controls */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={submitStatus === 'submitting'}
              aria-busy={submitStatus === 'submitting'}
              className="w-full sm:w-auto flex-1 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitStatus === 'submitting' ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Saving Settings...
                </>
              ) : (
                'Save Settings'
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={!isDirty || submitStatus === 'submitting'}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-3 px-5 rounded-xl border border-slate-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <RefreshCw size={16} />
              Reset Defaults
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
