import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState, ReactNode } from 'react';
import Seo from '../components/Seo';
import { site } from '../config/site';

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return <div className="container-x flex min-h-[70vh] max-w-xl flex-col items-start justify-center pt-24"><Seo title={`${title} — Avenquo`} description={title} /><h1 className="text-4xl font-extrabold">{title}</h1><div className="mt-4 space-y-5 text-mute">{children}</div></div>;
}

// The page never *grants* a subscription. It asks the backend, which only reports "active" after webhook verification.
export function CheckoutSuccess() {
  const [sp] = useSearchParams();
  const ref = sp.get('session_id') ?? sp.get('token');
  const [state, setState] = useState<'checking' | 'active' | 'pending' | 'error'>('checking');
  useEffect(() => {
    if (!site.apiBase || !ref) { setState('pending'); return; }
    fetch(`${site.apiBase}/api/checkout/status?ref=${encodeURIComponent(ref)}`).then((r) => r.json()).then((j) => setState(j.status === 'active' ? 'active' : 'pending')).catch(() => setState('error'));
  }, [ref]);
  return (
    <Shell title="Payment received">
      {state === 'checking' && <p>Confirming your payment…</p>}
      {state === 'active' && <p>Your subscription is active. Thank you.</p>}
      {state === 'pending' && <p>We are waiting for payment confirmation from the provider. Your subscription activates once it is verified.</p>}
      {state === 'error' && <p>We could not check your payment status. Contact us if you were charged.</p>}
      <Link to="/" className="btn-primary">Back to home</Link>
    </Shell>
  );
}
export const CheckoutCancel = () => <Shell title="Checkout cancelled"><p>No payment was taken. You can pick a plan again whenever you are ready.</p><Link to="/#pricing" className="btn-primary">View pricing</Link></Shell>;
export const NotFound = () => <Shell title="Page not found"><p>That page does not exist or has moved.</p><Link to="/" className="btn-primary">Back to home</Link></Shell>;
