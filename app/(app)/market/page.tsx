import type { Metadata } from 'next';
import Link from 'next/link';
import { ShoppingBag, Store, Truck } from 'lucide-react';
import { Artwork } from '@/components/media';
import { Badge, EmptyState, InfoNotice, PageHeader, UnavailableNotice } from '@/components/ui';
import { listProducts } from '@/lib/data/catalogue';
import { formatPrice } from '@/lib/utils';

export const metadata: Metadata = { title: 'Market' };

export default async function MarketPage() {
  const result = await listProducts();

  return (
    <div className="app-page">
      <PageHeader
        eyebrow="Zimflix Market"
        title="A future home for verified local makers."
        description="Product and seller interfaces are being designed alongside the content platform. Checkout is not implemented, no order can be placed and no seller is represented as verified."
        actions={
          <Link className="btn btn-secondary" href="/market/cart">
            <ShoppingBag size={15} /> Cart status
          </Link>
        }
      />

      <InfoNotice title="Commerce is not live">
        Prices shown on catalogue records, if any, are data fields — not an offer for sale. Zimflix does not process
        payments, hold stock or fulfil orders in this build. See the{' '}
        <Link href="/pricing">pricing status</Link>.
      </InfoNotice>

      {result.unavailable && (
        <UnavailableNotice title="Market catalogue unavailable">
          {result.error ?? 'The catalogue service is not connected, so no product or seller records can be read.'}
        </UnavailableNotice>
      )}

      {result.data.length > 0 ? (
        <div className="product-grid">
          {result.data.map((product) => (
            <Link href={`/market/product/${product.slug}`} className="product-card" key={product.id}>
              <Artwork image={product.image_url} title={product.title} kind="square" />
              <div className="product-card-copy">
                <span className="product-category">{product.category ?? 'Local product'}</span>
                <h2>{product.title}</h2>
                <strong>{formatPrice(product.price_cents, product.currency)}</strong>
                <span className="product-stock">
                  {product.status === 'out_of_stock' ? 'Out of stock' : `${product.stock_count} in stock record`}
                </span>
                <Badge tone="outline">Checkout not live</Badge>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Store size={28} />}
          eyebrow={result.unavailable ? 'Service unavailable' : 'No products'}
          title={result.unavailable ? 'The market shelf is offline.' : 'No market products published.'}
          description="Seller verification, product records and server-side payments are prerequisites. No sample product, seller or review has been invented."
          action={
            <Link className="btn btn-secondary" href="/contact">
              <Truck size={14} /> Seller enquiry
            </Link>
          }
        />
      )}
    </div>
  );
}
