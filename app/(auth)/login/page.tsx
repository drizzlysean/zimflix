import type { Metadata } from 'next';
import Link from 'next/link';
import { Info, ShieldAlert } from 'lucide-react';
import { LoginForm } from '@/components/auth-forms';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { safeNextPath } from '@/lib/utils';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const configured = isSupabaseConfigured;

  return (
    <div className="auth-page">
      <span className="eyebrow">Welcome back</span>
      <h1>Sign in to Zimflix.</h1>
      <p className="auth-lede">
        Use the email and password attached to your Zimflix account. Accounts are only created when the authentication
        service is connected.
      </p>

      {!configured && (
        <div className="notice notice-warn">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Authentication backend unavailable</strong>
            <p>
              The Supabase project is not configured or reachable, so sign-in cannot complete. No credentials are
              checked and no session is created. The form remains visible so the flow can be tested once the project is
              restored.
            </p>
          </div>
        </div>
      )}
      {params.error && (
        <div className="notice notice-warn">
          <Info size={18} aria-hidden="true" />
          <div>
            <strong>Sign-in link problem</strong>
            <p>{params.error}</p>
          </div>
        </div>
      )}
      {params.message && (
        <div className="notice notice-info">
          <Info size={18} aria-hidden="true" />
          <div>
            <p>{params.message}</p>
          </div>
        </div>
      )}

      <LoginForm next={next} />

      <div className="auth-divider">
        <span>New or returning?</span>
      </div>
      <div className="auth-secondary-actions">
        <Link className="btn btn-secondary btn-block" href="/register">
          Create an account
        </Link>
        <Link className="auth-inline-link" href="/verify-email">
          Resend a verification email
        </Link>
      </div>
    </div>
  );
}
