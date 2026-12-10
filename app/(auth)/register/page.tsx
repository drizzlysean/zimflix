import type { Metadata } from 'next';
import { ShieldAlert } from 'lucide-react';
import { RegisterForm } from '@/components/auth-forms';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = { title: 'Create an account' };

export default function RegisterPage() {
  return (
    <div className="auth-page">
      <span className="eyebrow">Create your account</span>
      <h1>Join Zimflix.</h1>
      <p className="auth-lede">
        Create an account for the planned service. Registration requests are handled by Supabase Auth; if email
        verification is configured, you will need to verify your address before signing in.
      </p>

      {!isSupabaseConfigured && (
        <div className="notice notice-warn">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <strong>Account service unavailable</strong>
            <p>
              The Supabase project is not configured or reachable. Submitting this form will report that registration
              could not complete. No account is created and no success is simulated.
            </p>
          </div>
        </div>
      )}

      <RegisterForm />
    </div>
  );
}
