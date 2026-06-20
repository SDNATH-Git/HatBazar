import { useState } from 'react';
import { useApp } from '../store';
import { getProduct } from '../data';

export function CheckoutPage() {
  const { navigate, showToast } = useApp();
  const tomato = getProduct('tomato')!;
  const [pay, setPay] = useState<'bkash' | 'nagad' | 'cod'>('bkash');
  const [slot, setSlot] = useState('evening');
  const [done, setDone] = useState(false);

  const subtotal = 90; // 2kg x 45
  const delivery = 30;
  const total = subtotal + delivery;

  const slots = [
    { v: 'morning', l: 'সকাল ১০–১২ (আজ)' },
    { v: 'evening', l: 'বিকেল ২–৪ (আজ)' },
    { v: 'night', l: 'সন্ধ্যা ৫–৭ (আজ)' },
  ];

  const confirms = [
    { v: 'bkash', l: 'bKash', desc: 'বাংলাদেশের #১ মোবাইল পেমেন্ট', color: 'pink' },
    { v: 'nagad', l: 'Nagad', desc: 'সরকারি ডিজিটাল পেমেন্ট', color: 'orange' },
    { v: 'cod', l: 'ক্যাশ অন ডেলিভারি', desc: 'ডেলিভারিতে নগদ দিন', color: 'gray' },
  ] as const;

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center pb-24 md:pb-20">
        <div className="rounded-2xl border border-brand-light bg-white p-8 shadow-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-3xl">✅</div>
          <h2 className="mt-4 text-2xl font-bold text-brand-dark">অর্ডার সম্পন্ন হয়েছে!</h2>
          <p className="mt-2 text-gray-600">অর্ডার নম্বর: <strong>#HB-2024-0847</strong></p>
          <p className="text-gray-600">আনুমানিক ডেলিভারি: আজ বিকেল ২–৪টা</p>
          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={() => showToast('অর্ডার ট্র্যাকিং শুরু হয়েছে 🚚')}
              className="btn-primary w-full"
            >
              অর্ডার ট্র্যাক করুন →
            </button>
            <button
              onClick={() => navigate({ name: 'home' })}
              className="rounded-xl py-3 text-sm font-medium text-gray-500 hover:bg-gray-100"
            >
              হোমে ফিরুন
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 md:pb-8">
      <h1 className="mb-6 text-3xl font-bold text-ink">চেকআউট</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* form */}
        <div className="space-y-6 lg:col-span-2">
          {/* step 1 */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 font-bold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary text-xs text-white">1</span>
              ডেলিভারি তথ্য
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm text-gray-600">নাম</label>
                <input
                  defaultValue="রহিমা বেগম"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-gray-600">ফোন নম্বর</label>
                <input
                  defaultValue="01XXXXXXXXX"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-brand-primary focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1 block text-sm text-gray-600">ঠিকানা</label>
              <textarea
                defaultValue="বাসা #১২, রোড #৩, পাহাড়তলী, চট্টগ্রাম"
                rows={2}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-sm text-gray-600">ডেলিভারি স্লট</label>
              <div className="space-y-2">
                {slots.map((s) => (
                  <label
                    key={s.v}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm ${
                      slot === s.v ? 'border-brand-primary bg-brand-light' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      checked={slot === s.v}
                      onChange={() => setSlot(s.v)}
                      className="accent-brand-primary"
                    />
                    {s.l}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* step 2 */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 font-bold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary text-xs text-white">2</span>
              পেমেন্ট পদ্ধতি
            </h2>
            <div className="space-y-2">
              {confirms.map((p) => (
                <label
                  key={p.v}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 ${
                    pay === p.v ? 'border-brand-primary bg-brand-light' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={pay === p.v}
                    onChange={() => setPay(p.v)}
                    className="accent-brand-primary"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-ink">{p.l}</div>
                    <div className="text-xs text-gray-500">{p.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* escrow notice */}
          <div className="rounded-2xl bg-brand-light p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔒</span>
              <div>
                <h3 className="font-bold text-brand-dark">আপনার টাকা নিরাপদ</h3>
                <p className="mt-1 text-sm text-gray-700">
                  আপনার ৳{total} Escrow-তে থাকবে।
                  <br />
                  পণ্য পৌঁছানোর পরেই কৃষক টাকা পাবেন।
                  <br />
                  সমস্যা হলে ১০০% রিফান্ড।
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setDone(true)}
            className="btn-primary w-full py-4 text-lg"
          >
            অর্ডার নিশ্চিত করুন ও পেমেন্ট করুন →
          </button>
        </div>

        {/* summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-bold text-ink">অর্ডার সারসংক্ষেপ</h2>
            <div className="flex items-center gap-3 pb-4">
              <img src={tomato.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1">
                <div className="font-medium text-ink">{tomato.name}</div>
                <div className="text-xs text-gray-500">২ কেজি × ৳{tomato.price} = ৳{subtotal}</div>
              </div>
            </div>
            <div className="space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>পণ্যমূল্য:</span>
                <span>৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>ডেলিভারি:</span>
                <span>৳{delivery}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4 text-lg font-bold text-brand-primary">
              <span>মোট:</span>
              <span>৳{total}</span>
            </div>
            <div className="mt-4 flex gap-2">
              <span className="rounded-md bg-pink-100 px-2 py-1 text-xs font-medium text-pink-700">bKash</span>
              <span className="rounded-md bg-orange-100 px-2 py-1 text-xs font-medium text-accent-orange">Nagad</span>
              <span className="text-xs text-gray-500">গ্রহণযোগ্য</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
