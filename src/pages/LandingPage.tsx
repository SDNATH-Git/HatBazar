import { useState, useRef, useEffect } from 'react';
import { useApp } from '../store';
import { useReveal } from '../hooks/useReveal';
import { products, farmers, reviews } from '../data';
import { ProductCard } from '../components/ProductCard';
import { Badge, Stars, VerifiedBadge } from '../components/ui';

export function LandingPage() {
  return (
    <div className="bg-white">
      <Hero />
      <TrustBar />
      <HowItWorks />
      <FeaturedFarmers />
      <ProductShowcase />
      <PriceBoard />
      <WhyHatbazar />
      <Testimonials />
      <CityBanner />
    </div>
  );
}



/* ---------- HERO ---------- */
function Hero() {
  const { navigate, setRoleModalOpen } = useApp();
  return (
    <section className="relative overflow-hidden mesh-bg ">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute -left-20 top-8 h-72 w-72 rounded-full bg-brand-primary/20 blur-3xl" />
        <div className="animate-blob absolute right-0 top-32 h-80 w-80 rounded-full bg-accent-orange/15 blur-3xl [animation-delay:4s]" />
        <div className="animate-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-dark/15 blur-3xl [animation-delay:8s]" />
      </div>

      <div className="relative mx-auto  grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-5 md:py-24">
        {/* left */}
        <div className="md:col-span-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand-primary shadow-sm backdrop-blur">
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            🌿 চট্টগ্রামে এখন চালু • Launched in Chittagong
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-6xl">
            ঘরে বসে পান
            <br />
            গ্রামের{' '}
            <span className="text-gradient relative">
              তাজা হাট
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 300 10"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M2 7C70 3 200 2 298 6" stroke="#E07B00" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            কোনো মধ্যস্বত্বভোগী নেই। ফরমালিনমুক্ত সবজি ও ফল।
            <br />
            বাজারের চেয়ে কম দামে — সকালে অর্ডার, বিকেলে ডেলিভারি।
          </p>

          <button
            onClick={() => navigate({ name: 'farmer', id: 'ali' })}
            className="group mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary transition-all hover:gap-2"
          >
            আপনি কি কৃষক? আজই যোগ দিন — নিজেই দাম ঠিক করুন
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setRoleModalOpen(true)}
              className="group relative overflow-hidden rounded-2xl bg-brand-primary px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand-primary/30 transition-all hover:shadow-xl hover:shadow-brand-primary/40 active:scale-95"
            >
              <span className="relative z-10">🛒 বাজার শুরু করুন</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
            <button
              onClick={() => navigate({ name: 'products' })}
              className="rounded-2xl border border-gray-300 bg-white/60 px-6 py-4 font-semibold text-ink backdrop-blur transition-all hover:border-brand-primary hover:text-brand-primary active:scale-95"
            >
              পণ্য দেখুন
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-brand-primary">✅</span> ফরমালিনমুক্ত গ্যারান্টি
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>🔒</span> Escrow পেমেন্ট
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>⚡</span> সকালে অর্ডার, বিকেলে ডেলিভারি
            </span>
          </div>
        </div>

        {/* right — premium floating glassmorphism composition */}
        <div className="relative md:col-span-2">
          <HeroComposition />
        </div>
      </div>

      {/* wave separator */}
      <div className="relative">
        <svg className="block h-12 w-full md:h-16" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 30C1200 60 960 10 720 30C480 50 240 70 0 30L0 80Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}





/* ---------- HERO COMPOSITION (SaaS-style floating cards) ---------- */
function HeroComposition() {
  const { addToCart } = useApp();
  const tomato = products[0];
  const farmer = farmers[0];

  return (
    <div className="relative mx-auto h-[520px] w-full max-w-md sm:h-[560px]">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/25 blur-3xl" />
        <div className="absolute right-4 top-10 h-40 w-40 rounded-full bg-accent-orange/20 blur-3xl" />
      </div>

      {/* subtle dotted pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(circle, #14532D 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* MAIN CENTER CARD — product */}
      <div
        className="animate-float absolute left-1/4 top-6/2 bottom-16 z-20 w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-white/70 p-5 shadow-2xl ring-1 ring-white/70 backdrop-blur-2xl sm:w-[300px]"
      >
        {/* freshness score ring */}
        <div className="absolute -right-3 -top-3 z-30 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white shadow-lg ring-2 ring-brand-primary/20">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="#E5E7EB" strokeWidth="4" />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="#1F7A3D"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${(96 / 100) * 150.8} 150.8`}
            />
          </svg>
          <span className="relative text-base font-bold text-brand-primary">96%</span>
        </div>

        {/* product image */}
        <div className="group relative mb-3 h-36 overflow-hidden rounded-2xl">
          <img
            src={tomato.image}
            alt={tomato.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <span className="absolute left-2 top-2 rounded-full bg-brand-primary/90 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
            🌿 আজ সংগ্রহ
          </span>
        </div>

        {/* name + verified farmer */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold leading-tight text-ink">{tomato.name}</h3>
            <div className="mt-1 flex items-center gap-1.5">
              <VerifiedBadge className="!px-1.5 !py-0 !text-[10px]" />
            </div>
          </div>
        </div>

        {/* price */}
        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-brand-primary">৳{tomato.price}</span>
              <span className="text-xs text-gray-500">/কেজি</span>
            </div>
            <span className="text-xs text-gray-400 line-through">বাজার ৳{tomato.marketPrice}</span>
          </div>
          <span className="rounded-full bg-brand-light px-2 py-1 text-[10px] font-bold text-brand-dark">
            ৩১% কম
          </span>
        </div>

        {/* add to cart */}
        <button
          onClick={() => addToCart(tomato.id)}
          className="group mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-brand-dark py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/30 transition-all hover:shadow-xl hover:shadow-brand-primary/40 active:scale-[0.97]"
        >
          <span>🛒 কার্টে যুক্ত করুন</span>
        </button>
      </div>



      {/* CARD 1 — Farmer Profile (top-left) */}
      <div
        className="animate-float-slow absolute -left-2 top-2 z-30 w-[180px] rounded-2xl bg-white/75 p-3.5 shadow-xl ring-1 ring-white/70 backdrop-blur-xl sm:-left-6"
      >
        <div className="flex items-center gap-2.5">
          <div className="relative shrink-0">
            <img
              src={farmer.avatar}
              alt={farmer.name}
              className="h-11 w-11 rounded-full border-2 border-brand-primary object-cover"
            />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary text-[8px] text-white ring-2 ring-white">
              ✓
            </span>
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-ink">{farmer.name}</div>
            <div className="truncate text-[10px] text-gray-500">📍 {farmer.location}</div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-gray-100 pt-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-1.5 py-0.5 text-[9px] font-bold text-brand-dark">
            ✅ যাচাইকৃত
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-ink">
            <Stars rating={farmer.rating} className="h-3 w-3" />
            {farmer.rating}
          </span>
        </div>
      </div>

      {/* CARD 2 — Live Market Price (top-right) */}
      <div
        className="animate-float-slow absolute -right-2 top-0 z-30 w-[170px] rounded-2xl bg-white/75 p-3.5 shadow-xl ring-1 ring-white/70 backdrop-blur-xl sm:-right-6 [animation-delay:1s]"
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wide text-gray-500">বাজারদর</span>
          <span className="flex items-center gap-1 text-[9px] font-semibold text-brand-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-primary" /> লাইভ
          </span>
        </div>
        {/* mini trend sparkline */}
        <svg className="mb-2 h-7 w-full" viewBox="0 0 140 28" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F7A3D" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1F7A3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 20 L20 16 L40 18 L60 10 L80 12 L100 6 L120 8 L140 4"
            stroke="#1F7A3D"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M0 20 L20 16 L40 18 L60 10 L80 12 L100 6 L120 8 L140 4 L140 28 L0 28 Z" fill="url(#spark)" />
        </svg>
        <ul className="space-y-1 text-[11px]">
          <li className="flex items-center justify-between">
            <span className="text-gray-600">🍅 টমেটো</span>
            <span className="font-bold text-ink">৳45 <span className="text-brand-primary">↑</span></span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-gray-600">🥔 আলু</span>
            <span className="font-bold text-ink">৳28 <span className="text-red-500">↓</span></span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-gray-600">🥭 আম</span>
            <span className="font-bold text-ink">৳120 <span className="text-brand-primary">↑</span></span>
          </li>
        </ul>
      </div>

      {/* CARD 3 — Quick Delivery (bottom-left) */}
      <div
        className="animate-float-slow absolute -left-1 bottom-6 z-30 w-[160px] rounded-2xl bg-white/75 p-3.5 shadow-xl ring-1 ring-white/70 backdrop-blur-xl sm:-left-4 [animation-delay:0.5s]"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-lg">🚚</div>
          <div>
            <div className="text-[10px] text-gray-500">ডেলিভারি</div>
            <div className="text-sm font-bold text-brand-dark">৫–৭ ঘণ্টায়</div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-2 border-t border-gray-100 pt-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-[10px]">📍</span>
          <span className="text-[10px] font-medium text-gray-600">রিয়েল-টাইম ট্র্যাকিং</span>
        </div>
      </div>

      {/* CARD 4 — Trust / Escrow (bottom-right) */}
      <div
        className="animate-float-slow absolute -right-1 bottom-4 z-30 w-[165px] rounded-2xl bg-white/75 p-3.5 shadow-xl ring-1 ring-white/70 backdrop-blur-xl sm:-right-4 [animation-delay:1.5s]"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-lg">🔒</div>
          <div className="text-xs font-bold leading-tight text-brand-dark">Escrow সুরক্ষিত</div>
        </div>
        <ul className="mt-2 space-y-1 border-t border-gray-100 pt-2 text-[10px] text-gray-600">
          <li className="flex items-center gap-1.5">
            <span className="text-brand-primary">✓</span> নিরাপদ লেনদেন
          </li>
          <li className="flex items-center gap-1.5">
            <span className="text-brand-primary">✓</span> ১০০% রিফান্ড গ্যারান্টি
          </li>
        </ul>
      </div>

      {/* mobile: stack cards simpler (hide 2 side cards on very small screens to avoid clutter) */}
      <div className="absolute inset-x-0 -bottom-2 z-10 text-center md:hidden">
        <span className="text-[10px] text-gray-400">swipe → explore</span>
      </div>
    </div>
  );
}

/* ---------- TRUST BAR ---------- */
function TrustBar() {
  const { ref, className } = useReveal();
  const stats = [
    { icon: '🧑‍🌾', num: '৫০০+', label: 'নিবন্ধিত কৃষক' },
    { icon: '📦', num: '১০,০০০+', label: 'সফল ডেলিভারি' },
    { icon: '🌿', num: '১০০%', label: 'ফরমালিনমুক্ত গ্যারান্টি' },
    { icon: '⭐', num: '৪.৮/৫', label: 'গড় রেটিং' },
  ];
  return (
    <section ref={ref} className={`bg-white ${className}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="group relative rounded-2xl border border-gray-100 bg-gradient-to-b from-white to-brand-light/30 p-5 text-center transition-all hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-lg"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-2xl transition-transform group-hover:scale-110">
              {s.icon}
            </div>
            <div className="text-2xl font-extrabold text-brand-primary md:text-3xl">{s.num}</div>
            <div className="mt-0.5 text-xs text-gray-500 md:text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- HOW IT WORKS ---------- */
function HowItWorks() {
  const { ref, className } = useReveal();
  const [tab, setTab] = useState<'buyer' | 'farmer'>('buyer');
  const buyerSteps = [
    { icon: '🔍', t: 'পণ্য বেছে নিন', d: 'চট্টগ্রামের কৃষকদের তাজা পণ্য ব্রাউজ করুন' },
    { icon: '💳', t: 'নিরাপদে পেমেন্ট করুন', d: 'bKash বা Nagad দিয়ে। Escrow-তে নিরাপদ।' },
    { icon: '🚚', t: 'ঘরে পৌঁছে যায়', d: 'সকালে অর্ডার করলে বিকেলে ডেলিভারি।' },
  ];
  const farmerSteps = [
    { icon: '📝', t: 'নিবন্ধন করুন', d: 'ফোন নম্বর দিয়ে সহজেই' },
    { icon: '📸', t: 'পণ্য আপলোড করুন', d: 'ছবি তুলুন, দাম দিন নিজেই' },
    { icon: '💰', t: 'সরাসরি আয় করুন', d: 'bKash/Nagad-এ পেমেন্ট' },
  ];
  const steps = tab === 'buyer' ? buyerSteps : farmerSteps;
  return (
    <section ref={ref} className={`relative mx-auto max-w-7xl px-4 py-20 ${className}`}>
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">কীভাবে কাজ করে</p>
        <h2 className="text-3xl font-bold text-ink md:text-4xl">মাত্র ৩ ধাপে শেষ</h2>
      </div>
      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-full bg-brand-light p-1">
          {(['buyer', 'farmer'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all ${tab === t ? 'bg-brand-primary text-white shadow-md' : 'text-brand-dark hover:bg-white/50'
                }`}
            >
              {t === 'buyer' ? 'ক্রেতার জন্য' : 'কৃষকের জন্য'}
            </button>
          ))}
        </div>
      </div>
      <div className="relative grid gap-6 md:grid-cols-3">
        {/* connecting line on desktop */}
        <div className="absolute left-0 right-0 top-12 hidden h-0.5 bg-gradient-to-r from-brand-primary/0 via-brand-primary/20 to-brand-primary/0 md:block" />
        {steps.map((s, i) => (
          <div
            key={i}
            className="group relative rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition-all hover:-translate-y-2 hover:border-brand-primary/30 hover:shadow-2xl"
          >
            <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-light to-brand-primary/10 text-3xl shadow-inner transition-transform group-hover:scale-110">
              {s.icon}
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent-orange text-xs font-bold text-white shadow">
                {i + 1}
              </span>
            </div>
            <h3 className="font-bold text-ink">{s.t}</h3>
            <p className="mt-1.5 text-sm text-gray-500">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FEATURED FARMERS ---------- */
function FeaturedFarmers() {
  const { ref, className } = useReveal();
  const { navigate } = useApp();
  return (
    <section ref={ref} className={`relative overflow-hidden bg-brand-light py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">ভেরিফায়েড কৃষক</p>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">
            আমাদের যাচাইকৃত কৃষকদের সাথে পরিচিত হন
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {farmers.map((f) => (
            <div
              key={f.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={f.coverImage}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <img
                  src={f.avatar}
                  alt={f.name}
                  className="absolute -bottom-8 left-5 h-16 w-16 rounded-full border-4 border-white object-cover shadow-lg"
                />
              </div>
              <div className="px-5 pb-5 pt-10">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-ink">{f.name}</h3>
                    <p className="text-xs text-gray-500">📍 {f.location}</p>
                  </div>
                  <VerifiedBadge />
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-gray-600">{f.story}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {f.specialty.map((s) => (
                    <Badge key={s} tone="gray">{s}</Badge>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Stars rating={f.rating} className="h-3.5 w-3.5" />
                    {f.rating} ({f.reviewCount})
                  </span>
                  <button
                    onClick={() => navigate({ name: 'farmer', id: f.id })}
                    className="text-sm font-semibold text-brand-primary transition-all hover:gap-1.5 hover:underline"
                  >
                    দোকানে যান →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PRODUCT SHOWCASE ---------- */
function ProductShowcase() {
  const { ref, className } = useReveal();
  const { navigate } = useApp();
  const [cat, setCat] = useState('সব');
  const cats = ['সব', 'সবজি', 'ফল', 'SuperShop'];
  const filtered =
    cat === 'সব'
      ? products
      : cat === 'SuperShop'
        ? products.filter((p) => p.channel === 'supershop')
        : products.filter((p) => p.category === cat);
  return (
    <section ref={ref} className={`mx-auto max-w-7xl px-4 py-20 ${className}`}>
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">আজকের পণ্য</p>
        <h2 className="text-3xl font-bold text-ink md:text-4xl">সরাসরি খামার থেকে তাজা</h2>
      </div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${cat === c
              ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30'
              : 'bg-brand-light text-brand-dark hover:bg-brand-primary/10'
              }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <button
          onClick={() => navigate({ name: 'products' })}
          className="group inline-flex items-center gap-2 rounded-2xl bg-accent-orange px-8 py-3.5 font-semibold text-white shadow-lg shadow-accent-orange/30 transition-all hover:shadow-xl active:scale-95"
        >
          আরও পণ্য দেখুন
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- PRICE BOARD ---------- */
function PriceBoard() {
  const { ref, className } = useReveal();
  const rows = [
    { p: 'টমেটো (১ কেজি)', hb: 45, m: 65 },
    { p: 'আলু (১ কেজি)', hb: 30, m: 38 },
    { p: 'ফুলকপি (১ পিস)', hb: 35, m: 50 },
    { p: 'পেঁপে (১ কেজি)', hb: 25, m: 35 },
    { p: 'বেগুন (১ কেজি)', hb: 40, m: 55 },
  ];
  const totalSavings = rows.reduce((s, r) => s + (r.m - r.hb), 0);
  return (
    <section ref={ref} className={`py-20 ${className}`}>
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">স্বচ্ছ দাম</p>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">আজকের বাজারদর — HatBazar vs বাজার</h2>
          <p className="mt-2 text-gray-500">আমরা সবসময় স্বচ্ছ</p>
        </div>
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100">
          <table className="w-full text-center">
            <thead>
              <tr className="bg-brand-dark text-white">
                <th className="px-5 py-4 text-left">পণ্য</th>
                <th className="px-5 py-4">HatBazar</th>
                <th className="px-5 py-4">বাজার</th>
                <th className="px-5 py-4">সঞ্চয়</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.p}
                  className={`border-b border-gray-50 transition-colors hover:bg-brand-light/40 ${i % 2 === 0 ? 'bg-white' : 'bg-brand-light/20'
                    }`}
                >
                  <td className="px-5 py-4 text-left font-medium text-ink">{r.p}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-brand-light px-2.5 py-1 font-bold text-brand-primary">৳{r.hb}</span>
                  </td>
                  <td className="px-5 py-4 text-gray-400 line-through">৳{r.m}</td>
                  <td className="px-5 py-4 font-bold text-brand-primary">৳{r.m - r.hb} ✅</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-brand-light font-bold">
                <td className="px-5 py-3 text-left text-brand-dark" colSpan={3}>
                  মোট সাশ্রয় (৫ পণ্যে)
                </td>
                <td className="px-5 py-3 text-brand-primary">৳{totalSavings} 🎉</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-4 text-center text-xs text-gray-500">
          দাম প্রতিদিন সকাল ৮টায় আপডেট হয় • শেষ আপডেট: আজ সকাল ৮:০০
        </p>
      </div>
    </section>
  );
}

/* ---------- WHY HATBAZAR ---------- */
function WhyHatbazar() {
  const { ref, className } = useReveal();
  const { navigate } = useApp();
  const buyerB = [
    { icon: '🌿', t: 'ফরমালিনমুক্ত', d: 'সরাসরি খামার থেকে তাজা' },
    { icon: '💰', t: 'কম দাম', d: 'বাজারের চেয়ে ১৫–৩০% কম' },
    { icon: '🔒', t: 'Escrow পেমেন্ট', d: 'ডেলিভারির আগে নিরাপদ' },
    { icon: '⚡', t: 'দ্রুত ডেলিভারি', d: 'সকালে অর্ডার, বিকেলে পৌঁছায়' },
    { icon: '⭐', t: 'যাচাইকৃত কৃষক', d: 'প্রতিটি কৃষক ভেরিফায়েড' },
  ];
  const farmerB = [
    { icon: '💵', t: 'মধ্যস্বত্বভোগী নেই', d: 'পুরো দাম আপনার' },
    { icon: '📱', t: 'সহজ আপলোড', d: 'মোবাইলে পণ্য আপলোড' },
    { icon: '🏷️', t: 'নিজের দাম', d: 'আপনিই দাম নির্ধারণ করবেন' },
    { icon: '💳', t: 'দ্রুত পেমেন্ট', d: 'bKash/Nagad-এ সাথে সাথে' },
    { icon: '🌟', t: 'Verified Badge', d: 'বিশ্বাসযোগ্যতার চিহ্ন' },
  ];
  return (
    <section ref={ref} className={`bg-brand-light py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">কেন HatBazar</p>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">কেন HatBazar বেছে নেবেন?</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {/* buyer */}
          <div className="group relative overflow-hidden rounded-3xl border border-brand-primary/20 bg-gradient-to-br from-brand-light to-white p-8 shadow-sm transition-all hover:shadow-2xl">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-primary/10 blur-2xl" />
            <div className="relative">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-3xl">🛒</span>
                <h3 className="text-2xl font-bold text-brand-dark">ক্রেতার জন্য</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {buyerB.map((b) => (
                  <li key={b.t} className="flex items-start gap-3 rounded-xl bg-white/60 p-2.5 transition-colors hover:bg-white">
                    <span className="text-xl">{b.icon}</span>
                    <div>
                      <div className="font-semibold text-ink">{b.t}</div>
                      <div className="text-sm text-gray-500">{b.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate({ name: 'products' })}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary py-3.5 font-semibold text-white shadow-lg shadow-brand-primary/30 transition-all hover:bg-brand-dark active:scale-95"
              >
                এখনই বাজার করুন
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>

          {/* farmer */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark to-brand-primary p-8 text-white shadow-lg transition-all hover:shadow-2xl">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-3xl">🌾</span>
                <h3 className="text-2xl font-bold">কৃষকের জন্য</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {farmerB.map((b) => (
                  <li key={b.t} className="flex items-start gap-3 rounded-xl bg-white/10 p-2.5 backdrop-blur transition-colors hover:bg-white/15">
                    <span className="text-xl">{b.icon}</span>
                    <div>
                      <div className="font-semibold">{b.t}</div>
                      <div className="text-sm text-white/70">{b.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate({ name: 'farmer', id: 'ali' })}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-brand-dark active:scale-95"
              >
                কৃষক হিসেবে যোগ দিন
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const { ref, className } = useReveal();
  const [idx, setIdx] = useState(0);
  const timer = useRef<number | null>(null);

  const start = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setIdx((i) => (i + 1) % reviews.length), 3000);
  };
  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
  };
  useEffect(() => {
    start();
    return stop;
  }, []);
  const active = reviews[idx];
  return (
    <section
      ref={ref}
      className={`relative overflow-hidden py-20 ${className}`}
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      <div className="mesh-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-3xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-primary">রিভিউ</p>
          <h2 className="text-3xl font-bold text-ink md:text-4xl">তারা বলছেন</h2>
        </div>
        <div className="relative rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-gray-100 md:p-12">
          <div className="absolute -top-5 left-8 text-7xl leading-none text-brand-primary/30">"</div>
          <p className="relative mt-4 text-lg leading-relaxed text-gray-700 md:text-xl">{active.comment}</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <img
              src={active.avatar}
              alt=""
              className="h-14 w-14 rounded-full border-2 border-brand-primary object-cover shadow-md"
            />
            <div className="text-left">
              <div className="font-semibold text-ink">{active.name}</div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                {active.location} <Badge tone="green">{active.role}</Badge>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Stars rating={active.rating} className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-brand-primary' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CITY BANNER ---------- */
function CityBanner() {
  const { ref, className } = useReveal();
  const { showToast } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <section ref={ref} className={`relative overflow-hidden bg-brand-dark py-16 text-white ${className}`}>
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -left-10 top-0 h-60 w-60 rounded-full bg-brand-primary/30 blur-3xl" />
        <div className="animate-blob absolute right-0 bottom-0 h-60 w-60 rounded-full bg-accent-orange/20 blur-3xl [animation-delay:5s]" />
      </div>
      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
          🗺️ এখন চালু
        </span>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">HatBazar এখন চট্টগ্রামে</h2>
        <p className="mt-3 text-gray-200">
          পতেঙ্গা থেকে মীরসরাই — চট্টগ্রামের যেকোনো ঠিকানায় আমরা পৌঁছে দিই
        </p>
        <div className="mt-8 flex flex-col gap-2 sm:mx-auto sm:max-w-md sm:flex-row">
          <input
            ref={inputRef}
            type="text"
            placeholder="আপনার এলাকার নাম লিখুন"
            className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 backdrop-blur focus:border-white/40 focus:outline-none"
          />
          <button
            onClick={() => showToast('✅ আপনার এলাকায় ডেলিভারি পাওয়া যাচ্ছে!')}
            className="rounded-xl bg-accent-orange px-6 py-3 font-semibold text-white shadow-lg shadow-accent-orange/30 transition-all hover:brightness-110 active:scale-95"
          >
            দেখুন →
          </button>
        </div>
      </div>
    </section>
  );
}
