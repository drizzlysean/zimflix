import type { Metadata } from 'next';
import Link from 'next/link';
import { ReceiptText } from 'lucide-react';
import { AccessNotice, EmptyState, PageHeader } from '@/components/ui';
import { getViewer } from '@/lib/auth/viewer';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = { title: 'Orders' };

export default async function OrdersPage() {
  const viewer = await getViewer();

  if (!viewer.user) {
    return (
      <div className="app-page">
        <PageHeader eyebrow="Market" title="Your orders" description="Order history requires a connected account." />
        <AccessNotice
          title={isSupabaseConfigured ? 'Sign in to view orders' : 'Accounts are not connected'}
          description={
            isSupabaseConfigured
              ? 'No order can be placed yet, but the signed-in route is ready for a future order history.'
              : 'No orders can exist because the account and commerce services are not connected. No sample order has been created.'
          }
        />
        <Link className="text-link" href="/market">
          Back to Market
        </Link>
      </div>
    );
  }

  return (
    <div className="app-page">
      <PageHeader eyebrow="Market" title="Your orders" description="Read-only order history route." />
      <EmptyState
        icon={<ReceiptText size={28} />}
        eyebrow="No order history"
        title="No orders can exist in this build."
        description="Checkout, payment reconciliation and fulfilment are not implemented. An empty list here is the truthful state, not a loading error."
        action={
          <Link className="btn btn-secondary" href="/market">
            Return to Market
          </Link>
        }
      />
    </div>
  );
}
