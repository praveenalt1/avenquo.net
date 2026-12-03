import { useState, FormEvent } from 'react';

export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function useFormspree(formId: string) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!formId) { setStatus('error'); setMessage('This form is not connected yet. Set the Formspree form ID in .env.'); return; }
    const data = new FormData(form);
    if (data.get('_gotcha')) { setStatus('success'); return; } // honeypot: silently drop bots
    setStatus('loading'); setMessage('');
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (res.ok) { setStatus('success'); form.reset(); }
      else { const j = await res.json().catch(() => ({})); setStatus('error'); setMessage(j?.errors?.map((x: { message: string }) => x.message).join(', ') || 'Submission failed. Please try again.'); }
    } catch { setStatus('error'); setMessage('Network error. Check your connection and try again.'); }
  }
  return { status, message, submit };
}
