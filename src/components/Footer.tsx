import { useApp } from '../store';

export function Footer() {
  const { navigate } = useApp();
  return (
    <footer className="border-t border-gray-200 bg-white pb-20 md:pb-0">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <span className="text-lg font-bold text-brand-dark">হাটবাজার</span>
          </div>
          <p className="mt-2 text-sm text-gray-500">ঘরে বসে গ্রামের হাট</p>
          <p className="mt-4 text-sm text-gray-500">Made with ❤️ in Chittagong</p>
          <div className="mt-3 flex gap-3 text-xl">
            <span className="cursor-pointer">📘</span>
            <span className="cursor-pointer">📷</span>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-ink">ক্রেতার জন্য</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><button onClick={() => navigate({ name: 'products' })} className="hover:text-brand-primary">পণ্য ব্রাউজ</button></li>
            <li><button onClick={() => navigate({ name: 'checkout' })} className="hover:text-brand-primary">কার্ট</button></li>
            <li><button onClick={() => navigate({ name: 'checkout' })} className="hover:text-brand-primary">অর্ডার</button></li>
            <li><span className="hover:text-brand-primary cursor-pointer">FAQ</span></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-ink">কৃষকের জন্য</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><button onClick={() => navigate({ name: 'farmer', id: 'ali' })} className="hover:text-brand-primary">রেজিস্ট্রেশন</button></li>
            <li><button onClick={() => navigate({ name: 'farmer', id: 'ali' })} className="hover:text-brand-primary">ড্যাশবোর্ড</button></li>
            <li><span className="hover:text-brand-primary cursor-pointer">ব্লগ</span></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-ink">যোগাযোগ</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>📞 01XXXXXXXXX</li>
            <li>📧 hello@hatbazar.com.bd</li>
            <li>📍 চট্টগ্রাম</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 bg-brand-light py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-gray-600 sm:flex-row sm:text-left">
          <span>© ২০২৬ HatBazar.com.bd | All Rights Reserved</span>
          <div className="flex gap-2">
            <span className="rounded-md bg-pink-100 px-2 py-1 text-xs font-medium text-pink-700">bKash</span>
            <span className="rounded-md bg-orange-100 px-2 py-1 text-xs font-medium text-accent-orange">Nagad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
