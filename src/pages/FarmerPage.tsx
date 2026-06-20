import { getFarmer, getProductsByFarmer, reviews } from '../data';
import { useApp } from '../store';
import { ProductCard } from '../components/ProductCard';
import { Badge, Stars, VerifiedBadge } from '../components/ui';

export function FarmerPage({ id }: { id: string }) {
  const { navigate, showToast } = useApp();
  const farmer = getFarmer(id);

  if (!farmer) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">কৃষক পাওয়া যায়নি।</p>
        <button onClick={() => navigate({ name: 'home' })} className="mt-3 text-brand-primary hover:underline">
          হোমে ফিরুন
        </button>
      </div>
    );
  }

  const farmerProducts = getProductsByFarmer(farmer.id);
  const breakdown = [
    { star: 5, pct: 85 },
    { star: 4, pct: 10 },
    { star: 3, pct: 5 },
  ];

  return (
    <div className="pb-24 md:pb-0">
      {/* cover */}
      <div className="relative h-48 md:h-56">
        <img src={farmer.coverImage} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/20" />
        <button
          onClick={() => navigate({ name: 'home' })}
          className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-white"
        >
          ← পিছনে
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4">
        {/* profile */}
        <div className="-mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
          <img
            src={farmer.avatar}
            alt={farmer.name}
            className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg"
          />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold text-ink">{farmer.name}</h1>
              {farmer.verified && <VerifiedBadge />}
            </div>
            <p className="text-sm text-gray-500">📍 {farmer.location}</p>
            <p className="mt-0.5 text-xs text-gray-400">
              HatBazar-এ {new Date().getFullYear() - farmer.joinedYear} বছর
            </p>
          </div>
          <button
            onClick={() => showToast('কৃষক প্রোফাইল শেয়ার করা হয়েছে 📤', 'info')}
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            এই কৃষককে শেয়ার করুন 📤
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <Stars rating={farmer.rating} className="h-4 w-4" />
            <strong>{farmer.rating}</strong> ({farmer.reviewCount} রিভিউ)
          </span>
          <span>📦 <strong>{farmer.totalSales}</strong> বিক্রয়</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {farmer.specialty.map((s) => (
            <Badge key={s} tone="green">{s}</Badge>
          ))}
        </div>

        {/* story */}
        <div className="mt-8 rounded-2xl bg-brand-light p-6">
          <h2 className="mb-2 text-xl font-bold text-brand-dark">আলী ভাইয়ের গল্প</h2>
          <p className="border-l-4 border-brand-primary pl-4 text-lg italic leading-relaxed text-gray-700">
            {farmer.story}
          </p>
        </div>

        {/* farm details */}
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-ink">খামারের তথ্য</h2>
          <dl className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
            <div>
              <dt className="text-gray-500">খামারের আয়তন</dt>
              <dd className="mt-1 font-semibold text-ink">{farmer.landSize}</dd>
            </div>
            <div>
              <dt className="text-gray-500">চাষ পদ্ধতি</dt>
              <dd className="mt-1 font-semibold text-ink">{farmer.farmingMethod}</dd>
            </div>
            <div>
              <dt className="text-gray-500">এলাকা</dt>
              <dd className="mt-1 font-semibold text-ink">{farmer.location}</dd>
            </div>
            <div>
              <dt className="text-gray-500">সদস্যপদ</dt>
              <dd className="mt-1 font-semibold text-ink">{farmer.joinedYear} সাল থেকে</dd>
            </div>
          </dl>
        </div>

        {/* products */}
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-ink">আলী ভাইয়ের পণ্য</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {farmerProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* reviews */}
        <div className="mt-10 mb-12">
          <h2 className="mb-4 text-xl font-bold text-ink">রিভিউ ও রেটিং</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-brand-primary">{farmer.rating}</div>
              <div className="mt-2 flex justify-center">
                <Stars rating={farmer.rating} className="h-5 w-5" />
              </div>
              <p className="mt-1 text-sm text-gray-500">{farmer.reviewCount} রিভিউ</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:col-span-2">
              {breakdown.map((b) => (
                <div key={b.star} className="mb-3 flex items-center gap-3 text-sm">
                  <span className="w-8 text-gray-600">{b.star}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-accent-orange" style={{ width: `${b.pct}%` }} />
                  </div>
                  <span className="w-10 text-right text-gray-500">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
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
        </div>
      </div>
    </div>
  );
}
