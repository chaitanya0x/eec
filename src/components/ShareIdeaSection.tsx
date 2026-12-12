import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Lock, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { IDEA_STAGES, type IdeaStage } from '../data/eecContent';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  idea: string;
  problemSolved: string;
  stage: IdeaStage;
  consent: boolean;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  idea: '',
  problemSolved: '',
  stage: 'Just an Idea',
  consent: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-().]+$/;

function validateClient(form: FormState): Record<string, string> {
  const errors: Record<string, string> = {};
  const fullName = form.fullName.trim();
  const email = form.email.trim().toLowerCase();
  const phone = form.phone.trim();
  const organization = form.organization.trim();
  const idea = form.idea.trim();
  const problemSolved = form.problemSolved.trim();

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone || !PHONE_ALLOWED_REGEX.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10–15 digit phone number.';
  }
  if (organization.length > 140) {
    errors.organization = 'Organization or college name must be under 140 characters.';
  }
  if (idea.length < 20) {
    errors.idea = 'Please share at least 20 characters describing your entrepreneurial idea.';
  }
  if (problemSolved.length < 10) {
    errors.problemSolved = 'Please share at least 10 characters on the problem your idea solves.';
  }
  if (!IDEA_STAGES.includes(form.stage)) {
    errors.stage = 'Please select your idea stage.';
  }
  if (!form.consent) {
    errors.consent = 'Please confirm that you agree to be contacted by EEC regarding your submission.';
  }

  return errors;
}

export default function ShareIdeaSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{ referenceId: string; submittedAt: string } | null>(null);

  const handleFieldChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validateClient(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    const clientFingerprint = `${form.email.trim().toLowerCase()}::${form.idea.trim().toLowerCase().replace(/\s+/g, ' ')}`;
    try {
      const priorSubmissionsRaw = window.sessionStorage.getItem('eec_submitted_fingerprints');
      const priorSubmissions: string[] = priorSubmissionsRaw ? JSON.parse(priorSubmissionsRaw) : [];
      if (priorSubmissions.includes(clientFingerprint)) {
        setSubmitError('You have already submitted this exact idea in this session.');
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          organization: form.organization.trim(),
          idea: form.idea.trim(),
          problemSolved: form.problemSolved.trim(),
          stage: form.stage,
          consent: form.consent,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error || 'Could not save your submission right now. Please try again.'
        );
        return;
      }

      try {
        const priorRaw = window.sessionStorage.getItem('eec_submitted_fingerprints');
        const prior: string[] = priorRaw ? JSON.parse(priorRaw) : [];
        window.sessionStorage.setItem(
          'eec_submitted_fingerprints',
          JSON.stringify([...prior, clientFingerprint])
        );
      } catch {
        // Ignore storage errors
      }

      setSubmittedRef({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setSubmitError('Network error while connecting to the server. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B1120] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors';

  return (
    <section
      id="share-idea"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0F172A] scroll-mt-16 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-indigo-500/8 dark:bg-indigo-600/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400 uppercase mb-3">
              Share Your Idea
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">
              Have an Idea? Let&apos;s Hear It.
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every great business starts with a simple idea. Tell us what you&apos;re thinking. We
              would love to hear your vision and help you connect with our entrepreneurial
              community.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#131C31] p-6">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Private &amp; Respectful Review
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Submissions are stored privately on our backend and are never published
                    publicly on this website.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700/70 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Your ideas matter. Our team will review your submission and connect with you if
                there is an opportunity to collaborate.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#131C31] p-6 sm:p-8 shadow-lg shadow-slate-900/5 dark:shadow-xl dark:shadow-black/30">
              {submittedRef ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Your idea has been received.
                    </h3>
                    <p className="mt-2 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Thank you for sharing your entrepreneurial vision with Eluru Entrepreneur Club.
                      Our team will review your submission and reach out if there is an opportunity
                      to connect or collaborate.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1120] px-4 py-3 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span>
                      Reference ID:{' '}
                      <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {submittedRef.referenceId}
                      </strong>
                    </span>
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                    <span>
                      Saved securely on{' '}
                      {new Date(submittedRef.submittedAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-slate-900 dark:text-white bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-colors"
                  >
                    Submit Another Idea
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/35 px-4 py-3 text-sm text-rose-800 dark:text-rose-200"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="eec-fullName" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                        Full Name <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="eec-fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="e.g., Sai Kiran Reddy"
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={fieldErrors.fullName ? 'err-fullName' : undefined}
                        className={inputCls}
                      />
                      {fieldErrors.fullName && (
                        <p id="err-fullName" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="eec-email" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                        Email Address <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="eec-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={120}
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                        className={inputCls}
                      />
                      {fieldErrors.email && (
                        <p id="err-email" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="eec-phone" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                        Phone Number <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="eec-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        maxLength={24}
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
                        className={inputCls}
                      />
                      {fieldErrors.phone && (
                        <p id="err-phone" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="eec-organization" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                        College / Organization <span className="text-slate-500 font-normal">(optional)</span>
                      </label>
                      <input
                        id="eec-organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        maxLength={140}
                        value={form.organization}
                        onChange={(e) => handleFieldChange('organization', e.target.value)}
                        placeholder="College, company, or independent"
                        aria-invalid={Boolean(fieldErrors.organization)}
                        aria-describedby={fieldErrors.organization ? 'err-organization' : undefined}
                        className={inputCls}
                      />
                      {fieldErrors.organization && (
                        <p id="err-organization" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-1.5">
                      <label htmlFor="eec-idea" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                        Your Entrepreneurial Idea <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <span className="font-mono tabular-nums text-[11px] text-slate-500">
                        {form.idea.length} / 3000
                      </span>
                    </div>
                    <textarea
                      id="eec-idea"
                      name="idea"
                      required
                      rows={4}
                      maxLength={3000}
                      value={form.idea}
                      onChange={(e) => handleFieldChange('idea', e.target.value)}
                      placeholder="Describe what you want to build, who it helps, and how you envision it working..."
                      aria-invalid={Boolean(fieldErrors.idea)}
                      aria-describedby={fieldErrors.idea ? 'err-idea' : undefined}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B1120] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors resize-y"
                    />
                    {fieldErrors.idea && (
                      <p id="err-idea" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.idea}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="eec-problem" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                      What problem does your idea solve? <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="eec-problem"
                      name="problemSolved"
                      required
                      rows={3}
                      maxLength={1500}
                      value={form.problemSolved}
                      onChange={(e) => handleFieldChange('problemSolved', e.target.value)}
                      placeholder="Explain the real pain point or gap you noticed..."
                      aria-invalid={Boolean(fieldErrors.problemSolved)}
                      aria-describedby={fieldErrors.problemSolved ? 'err-problem' : undefined}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B1120] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors resize-y"
                    />
                    {fieldErrors.problemSolved && (
                      <p id="err-problem" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.problemSolved}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="eec-stage" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                      What stage is your idea currently in? <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="eec-stage"
                      name="stage"
                      value={form.stage}
                      onChange={(e) => handleFieldChange('stage', e.target.value as IdeaStage)}
                      aria-invalid={Boolean(fieldErrors.stage)}
                      className={inputCls}
                    >
                      {IDEA_STAGES.map((stageOption) => (
                        <option key={stageOption} value={stageOption}>
                          {stageOption}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.stage && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{fieldErrors.stage}</p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-none py-1">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => handleFieldChange('consent', e.target.checked)}
                        className="mt-0.5 w-5 h-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-blue-600 focus:ring-blue-500 shrink-0"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300 leading-snug">
                        I agree to be contacted by Eluru Entrepreneur Club regarding my submission.
                      </span>
                    </label>
                    {fieldErrors.consent && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{fieldErrors.consent}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-500 dark:hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20 dark:shadow-blue-950/50 transition-all duration-150 whitespace-nowrap"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>SUBMITTING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>SUBMIT MY IDEA</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
