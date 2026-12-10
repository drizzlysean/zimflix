import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock, ReceiptText, ShoppingBag } from 'lucide-react';
import { EmptyState, PageHeader } from '@/components/ui';

export const metadata: Metadata = { title: 'Market cart' };

export default function CartPage() {
  return (
    <div className="app-page">
      <PageHeader
        eyebrow="Market"
        title="Cart status"
        description="No cart is active because checkout is not implemented. This page exists to make that state explicit."
        actions={
          <Link className="btn btn-secondary" href="/market">
            Back to Market
          </Link>
        }
      />
      <EmptyState
        icon={<ShoppingBag size={28} />}
        eyebrow="Checkout not live"
        title="There is nothing in a cart — and nowhere to pay."
        description="Zimflix Market is a read-only catalogue shell. Adding a product, taking payment and creating an order require seller verification, server-side payment integration, delivery rules and consumer terms. None of those are live."
        action={
          <Link className="btn btn-secondary" href="/market">
            Browse product shell
          </Link>
        }
        secondaryAction={
          <Link className="btn btn-ghost" href="/market/orders">
            <ReceiptText size={14} /> Order status
          </Link>
        }
      />
      <div className="notice notice-warn">
        <Lock size={18} />
        <div>
          <strong>No payment details should be sent</strong>
          <p>
            Do not enter card or mobile-money details anywhere claiming to be a Zimflix checkout. No Zimflix checkout
            exists on this site.
          </p>
        </div>
      </div>
    </div>
  );
}
