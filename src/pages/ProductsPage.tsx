import { useMemo, useState } from 'react';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';

type Sort = 'relevance' | 'new' | 'price-asc' | 'rating';

export function ProductsPage() {
  const [search, setSearch] = useState('');
  const [cats, setCats] = useState<string[]>([]);
  const [channel, setChannel] = useState<'all' | 'direct' | 'supershop'>('all');
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [freshness, setFreshness] = useState<'all' | 'আজ' | 'গতকাল'>('all');
  const [sort, setSort] = useState<Sort>('relevance');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleCat = (c: string) =>
    setCats((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const clear = () => {
    setCats([]);
    setChannel('all');
    setMaxPrice(500);
    setMinRating(0);
    setFreshness('all');
  };

  const filtered = useMemo(() => {
    let list = products.slice();
    if (search) list = list.filter((p) => p.name.includes(search) || p.nameEn.toLowerCase().includes(search.toLowerCase()));
    if (cats.length) list = list.filter((p) => cats.includes(p.category));
    if (channel !== 'all') list = list.filter((p) => p.channel === channel);
    list = list.filter((p) => p.price <= maxPrice);
    if (minRating) list = list.filter((p) => p.rating >= minRating);
    if (freshness !== 'all')
      list = list.filter((p) =>
        freshness === 'আজ' ? p.freshness.includes('আজ') : p.freshness.includes('গতকাল')
      );
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, cats, channel, maxPrice, minRating, freshness, sort]);

  const Filters = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-ink">ফিল্টার</h3>
        <button onClick={clear} className="text-xs text-brand-primary hover:underline">
          পরিষ্কার করুন
        </button>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium text-gray-700">ক্যাটাগরি</h4>
        <div className="space-y-1.5">
          {['সবজি', 'ফল', 'শস্য', 'মশলা'].map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={cats.includes(c)}
                onChange={() => toggleCat(c)}
                className="accent-brand-primary"
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium text-gray-700">চ্যানেল</h4>
        <div className="space-y-1.5">
          {[
            { v: 'all', l: 'উভয়' },
            { v: 'direct', l: 'সরাসরি কৃষক' },
            { v: 'supershop', l: 'SuperShop' },
          ].map((c) => (
            <label key={c.v} className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="radio"
                name="channel"
                checked={channel === c.v}
                onChange={() => setChannel(c.v as typeof channel)}
                className="accent-brand-primary"
              />
              {c.l}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium text-gray-700">
          মূল্য সীমা: ৳০ — ৳{maxPrice}
        </h4>
        <input
          type="range"
          min={0}
          max={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full accent-brand-primary"
        />
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium text-gray-700">রেটিং</h4>
        <div className="flex gap-2">
          {[
            { v: 0, l: 'সব' },
            { v: 4.5, l: '৪.৫+' },
            { v: 4.0, l: '৪.০+' },
          ].map((r) => (
            <button
              key={r.v}
              onClick={() => setMinRating(r.v)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                minRating === r.v ? 'bg-brand-primary text-white' : 'bg-brand-light text-brand-dark'
              }`}
            >
              {r.l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium text-gray-700">তাজাত্ব</h4>
        <div className="flex gap-2">
          {[
            { v: 'all', l: 'সব' },
            { v: 'আজ', l: 'আজ সংগ্রহ' },
            { v: 'গতকাল', l: 'গতকাল' },
          ].map((f) => (
            <button
              key={f.v}
              onClick={() => setFreshness(f.v as typeof freshness)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                freshness === f.v ? 'bg-brand-primary text-white' : 'bg-brand-light text-brand-dark'
              }`}
            >
              {f.l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 md:pb-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-ink">সব পণ্য</h1>
        <p className="mt-1 text-sm text-gray-500">
          {filtered.length}টি পণ্য পাওয়া গেছে
        </p>
      </div>

      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="পণ্য খুঁজুন... যেমন: টমেটো, আলু"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <button
        onClick={() => setDrawerOpen(true)}
        className="mb-4 rounded-lg bg-brand-light px-4 py-2 text-sm font-medium text-brand-dark lg:hidden"
      >
        ফিল্টার দেখুন
      </button>

      <div className="flex gap-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-5">
            <Filters />
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="font-medium text-gray-600">সাজানো:</span>
            {([
              { v: 'relevance', l: 'প্রাসঙ্গিক' },
              { v: 'new', l: 'নতুন' },
              { v: 'price-asc', l: 'দাম: কম-বেশি' },
              { v: 'rating', l: 'রেটিং' },
            ] as const).map((s) => (
              <button
                key={s.v}
                onClick={() => setSort(s.v)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  sort === s.v ? 'bg-brand-primary text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {s.l}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 py-20 text-center">
              <p className="text-gray-500">কোনো পণ্য পাওয়া যায়নি 😔</p>
              <button onClick={clear} className="mt-3 text-brand-primary hover:underline">
                ফিল্টার পরিবর্তন করুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setDrawerOpen(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="absolute right-0 top-0 h-full w-72 overflow-y-auto bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDrawerOpen(false)}
              className="mb-4 text-sm text-brand-primary"
            >
              ✕ বন্ধ করুন
            </button>
            <Filters />
          </div>
        </div>
      )}
    </div>
  );
}
