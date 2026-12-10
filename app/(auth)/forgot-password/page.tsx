import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { ForgotPasswordForm } from '@/components/auth-forms';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = { title: 'Reset your password' };

export default function ForgotPasswordPage() {
  return (
    <div className="auth-page">
      <span className="eyebrow">Password help</span>
      <h1>Reset your password.</h1>
      <p className="auth-lede">
        Enter the email address on your account. If the authentication and email services are configured, Supabase will
        send a reset link. For privacy, the response does not confirm whether an account exists.
      </p>

      {!isSupabaseConfigured && (
        <div className="notice notice-warn">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Reset service unavailable</strong>
            <p>The authentication project is not reachable. No email will be sent and no password can be reset here.</p>
          </div>
        </div>
      )}

      <ForgotPasswordForm />
      <p className="auth-switch">
        Need to verify an address? <Link href="/verify-email">Resend verification</Link>
      </p>
    </div>
  );
}
