import type { Metadata } from 'next';
import Link from 'next/link';
import { MailCheck, ShieldAlert } from 'lucide-react';
import { ResendVerificationForm } from '@/components/auth-forms';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = { title: 'Verify your email' };

export default function VerifyEmailPage() {
  return (
    <div className="auth-page">
      <span className="eyebrow">Email verification</span>
      <h1>Check your inbox.</h1>
      <p className="auth-lede">
        Registration may require email verification. Open the link in the message from the configured Zimflix
        authentication service, then return to sign in.
      </p>

      <div className="auth-icon-block">
        <MailCheck size={26} />
        <div>
          <h2>Nothing arrived?</h2>
          <p>Check spam, confirm the address used at registration, and request another verification message below.</p>
        </div>
      </div>

      {!isSupabaseConfigured && (
        <div className="notice notice-warn">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Email service unavailable</strong>
            <p>
              The authentication project is not reachable, so no verification email can be sent. No delivery is
              simulated.
            </p>
          </div>
        </div>
      )}

      <ResendVerificationForm />
      <p className="auth-switch">
        Already verified? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
