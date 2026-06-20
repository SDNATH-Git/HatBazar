import { useState } from 'react';
import { getProduct, getFarmer, getProductsByFarmer, reviews } from '../data';
import { useApp } from '../store';
import { ProductCard } from '../components/ProductCard';
import { Badge, ChannelBadge, Stars, VerifiedBadge } from '../components/ui';

export function ProductDetailPage({ id }: { id: string }) {
  const { addToCart, navigate } = useApp();
  const product = getProduct(id);
  const [qty, setQty] = useState(2);
  const [tab, setTab] = useState<'desc' | 'reviews'>('desc');
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">পণ্য পাওয়া যায়নি।</p>
        <button onClick={() => navigate({ name: 'products' })} className="mt-3 text-brand-primary hover:underline">
          পণ্য তালিকায় ফিরুন
        </button>
      </div>
    );
  }

  const farmer = getFarmer(product.farmerId);
  const related = getProductsByFarmer(product.farmerId).filter((p) => p.id !== product.id);
  const savings = product.marketPrice - product.price;
  const savingsPct = Math.round((savings / product.marketPrice) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 md:pb-8">
      <nav className="mb-4 text-sm text-gray-500">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-brand-primary">হোম</button>
        {' / '}
        <button onClick={() => navigate({ name: 'products' })} className="hover:text-brand-primary">পণ্য</button>
        {' / '}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* images */}
        <div>
          <div className="overflow-hidden rounded-xl">
            <img
              src={product.image}
              alt={product.name}
              className="h-[350px] w-full object-cover"
              style={{ opacity: activeImg === 0 ? 1 : activeImg === 1 ? 0.85 : 0.7 }}
            />
          </div>
          <div className="mt-3 flex gap-3">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${
                  activeImg === i ? 'border-brand-primary' : 'border-transparent'
                }`}
              >
                <img src={product.image} alt="" className="h-full w-full object-cover" style={{ opacity: 1 - i * 0.15 }} />
              </button>
            ))}
          </div>
        </div>

        {/* details */}
        <div>
          <div className="mb-2"><ChannelBadge channel={product.channel} /></div>
          <h1 className="text-3xl font-bold text-ink">{product.name}</h1>
          <p className="mt-1 text-sm text-brand-dark">🌿 {product.freshness.replace('সংগ্রহ করা', 'সকালে সংগ্রহ করা')}</p>

          <div className="mt-4 flex items-end gap-3">
            <span className="text-3xl font-bold text-brand-primary">৳{product.price}</span>
            <span className="text-gray-500">/{product.unit}</span>
            <span className="mb-1 text-lg text-gray-400 line-through">৳{product.marketPrice}</span>
            <Badge tone="green">৳{savings} সাশ্রয় ({savingsPct}%)</Badge>
          </div>

          <p className="mt-2 text-sm text-brand-dark">✅ {product.stock} {product.unit} মজুদ আছে</p>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-gray-600">পরিমাণ:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => addToCart(product.id, qty)}
              className="btn-primary flex-1 py-4"
            >
              🛒 কার্টে যুক্ত করুন
            </button>
            <button
              onClick={() => navigate({ name: 'checkout' })}
              className="btn-orange flex-1 border-2 border-accent-orange bg-transparent py-4 text-accent-orange"
            >
              ⚡ এখনই কিনুন
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-brand-light p-4 text-sm">
            <p className="text-gray-700">🚚 <strong>চট্টগ্রামে ডেলিভারি:</strong> সকাল ৭টার আগে অর্ডার করলে বিকেল ৪টার মধ্যে</p>
            <p className="mt-2 text-gray-700">🔒 <strong>Escrow নিরাপত্তা:</strong> ডেলিভারির আগে আপনার টাকা নিরাপদ</p>
          </div>
        </div>
      </div>

      {/* farmer card */}
      {farmer && (
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <img src={farmer.avatar} alt="" className="h-16 w-16 rounded-full border-2 border-brand-primary" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-ink">{farmer.name}</h3>
                {farmer.verified && <VerifiedBadge />}
              </div>
              <p className="text-sm text-gray-500">📍 {farmer.location}</p>
              <div className="mt-1 flex items-center gap-2">
                <Stars rating={farmer.rating} className="h-4 w-4" />
                <span className="text-sm text-gray-500">{farmer.rating} ({farmer.reviewCount} রিভিউ)</span>
              </div>
              <p className="mt-2 line-clamp-1 text-sm text-gray-600">{farmer.story}</p>
            </div>
            <button
              onClick={() => navigate({ name: 'farmer', id: farmer.id })}
              className="text-sm font-medium text-brand-primary hover:underline"
            >
              কৃষকের সব পণ্য দেখুন →
            </button>
          </div>
        </div>
      )}

      {/* description / reviews tabs */}
      <div className="mt-8">
        <div className="mb-4 flex gap-6 border-b">
          {([
            { v: 'desc', l: 'বিবরণ' },
            { v: 'reviews', l: `রিভিউ (${product.reviewCount})` },
          ] as const).map((t) => (
            <button
              key={t.v}
              onClick={() => setTab(t.v)}
              className={`relative pb-3 text-sm font-semibold ${
                tab === t.v ? 'text-brand-primary' : 'text-gray-500'
              }`}
            >
              {t.l}
              {tab === t.v && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-brand-primary" />}
            </button>
          ))}
        </div>
        {tab === 'desc' ? (
          <p className="max-w-3xl text-gray-700">{product.description}</p>
        ) : (
          <div className="space-y-4">
            {reviews.slice(0, 3).map((r, i) => (
              <div key={i} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt="" className="h-10 w-10 rounded-full" />
                  <div className="flex-1">
                    <div className="font-semibold text-ink">{r.name}</div>
                    <div className="text-xs text-gray-500">{r.location} <Badge tone="green">{r.role}</Badge></div>
                  </div>
                  <Stars rating={r.rating} className="h-4 w-4" />
                </div>
                <p className="mt-2 text-sm text-gray-700">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* related */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-ink">এই কৃষকের অন্যান্য পণ্য</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {related.map((p) => (
              <div key={p.id} className="w-60 shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
