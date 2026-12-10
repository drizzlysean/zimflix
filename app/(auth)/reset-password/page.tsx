import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { ResetPasswordForm } from '@/components/auth-forms';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = { title: 'Choose a new password' };

export default function ResetPasswordPage() {
  return (
    <div className="auth-page">
      <span className="eyebrow">Account security</span>
      <h1>Choose a new password.</h1>
      <p className="auth-lede">
        This page works only with a valid password-recovery session created by the link sent to your email. If the
        session is missing or expired, request a new link.
      </p>

      {!isSupabaseConfigured && (
        <div className="notice notice-warn">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Authentication backend unavailable</strong>
            <p>The reset request cannot be validated and no password update can be made.</p>
          </div>
        </div>
      )}

      <ResetPasswordForm />
      <p className="auth-switch">
        <Link href="/forgot-password">Request a new reset link</Link> · <Link href="/login">Back to sign in</Link>
      </p>
    </div>
  );
}
