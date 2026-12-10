import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Lock, ShieldCheck, Store } from 'lucide-react';
import { Artwork } from '@/components/media';
import { Badge, UnavailableNotice } from '@/components/ui';
import { getProduct, getSeller } from '@/lib/data/catalogue';
import { formatPrice } from '@/lib/utils';

export const metadata: Metadata = { title: 'Market product' };

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getProduct(slug);

  if (result.unavailable) {
    return (
      <div className="app-page">
        <UnavailableNotice title="Product unavailable">
          {result.error ?? 'The product record could not be loaded.'}
        </UnavailableNotice>
        <Link className="text-link" href="/market">
          <ArrowLeft size={14} /> Back to Market
        </Link>
      </div>
    );
  }

  if (!result.data) notFound();
  const product = result.data;
  const seller = await getSeller(product.seller_id);

  return (
    <div className="app-page product-detail">
      <Link className="text-link" href="/market">
        <ArrowLeft size={14} /> All market products
      </Link>

      <div className="product-detail-grid">
        <div className="product-detail-art">
          <Artwork image={product.image_url} title={product.title} kind="square" />
        </div>
        <div className="product-detail-copy">
          <Badge tone="gold">{product.category ?? 'Market'}</Badge>
          <h1>{product.title}</h1>
          <p className="product-price">{formatPrice(product.price_cents, product.currency)}</p>
          <p className="watch-synopsis">{product.description ?? 'No product description has been published.'}</p>

          {seller.data && (
            <Link className="seller-inline" href={`/market/seller/${seller.data.slug}`}>
              <Store size={15} />
              <span>
                Sold by <strong>{seller.data.display_name}</strong>
                {seller.data.is_verified ? ' · verified seller record' : ' · verification not confirmed'}
              </span>
            </Link>
          )}

          <button type="button" className="btn btn-primary btn-lg" disabled aria-disabled="true">
            <Lock size={15} /> Checkout is not available
          </button>
          <p className="help-text">
            This is a read-only product record. No cart, payment, delivery or order is created. Prices are not an offer.
          </p>

          <div className="product-safety">
            <ShieldCheck size={17} />
            <p>
              When commerce opens, payments must be processed server-side by a licensed provider. Zimflix will never ask
              for card details through a direct message or an unofficial link.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
