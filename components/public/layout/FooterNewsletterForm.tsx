'use client';

import { useState, type FormEvent } from 'react';

type SubmissionState =
  | { type: 'idle'; message: null }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

const INITIAL_STATE: SubmissionState = {
  type: 'idle',
  message: null,
};

export default function FooterNewsletterForm() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>(INITIAL_STATE);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setSubmissionState({
        type: 'error',
        message: 'Enter your email address before subscribing.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionState(INITIAL_STATE);

    try {
      const response = await fetch('/api/forms/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, website }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { message?: string; error?: string }
        | null;

      if (!response.ok) {
        setSubmissionState({
          type: 'error',
          message:
            payload?.error || 'We could not subscribe you right now. Please try again.',
        });
        return;
      }

      setEmail('');
      setSubmissionState({
        type: 'success',
        message: 'Thank you for subscribing to YTOP Global updates.',
      });
    } catch {
      setSubmissionState({
        type: 'error',
        message: 'We could not subscribe you right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
        {/* Honeypot field for automated spam bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          className="hidden"
        />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address."
          className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm placeholder:text-slate-300/70 text-white focus:outline-none focus:border-white/50 focus:ring-2 focus:ring-primary/50 transition-all duration-200"
          required
          aria-label="Email address"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all duration-200 text-sm font-semibold cursor-pointer shadow-sm disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap"
        >
          {isSubmitting ? 'Saving...' : 'Subscribe to Our Newsletter'}
        </button>
      </form>

      {submissionState.message ? (
        <p
          className={`mt-3 text-sm ${
            submissionState.type === 'success'
              ? 'text-emerald-300'
              : 'text-[#ffb4ab]'
          }`}
        >
          {submissionState.message}
        </p>
      ) : null}
    </div>
  );
}
