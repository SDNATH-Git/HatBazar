import { useState } from 'react';
import { useApp, type Route } from '../store';

export function Navbar() {
  const { route, navigate, cartCount, setRoleModalOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLink = (label: string, target: Route, active: boolean) => (
    <button
      onClick={() => {
        navigate(target);
        setMobileOpen(false);
      }}
      className={`text-sm font-medium transition-colors hover:text-brand-primary ${
        active ? 'text-brand-primary' : 'text-gray-700'
      }`}
    >
      {label}
    </button>
  );

  const isActive = (r: Route) => {
    if (route.name !== r.name) return false;
    if (r.name === 'product' && route.name === 'product') return route.id === r.id;
    if (r.name === 'farmer' && route.name === 'farmer') return route.id === r.id;
    return true;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-brand-light bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button onClick={() => navigate({ name: 'home' })} className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <div className="text-left">
              <div className="text-lg font-bold leading-none text-brand-dark">হাটবাজার</div>
              <div className="text-[10px] text-gray-500">ঘরে বসে গ্রামের হাট</div>
            </div>
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            {navLink('পণ্য', { name: 'products' }, isActive({ name: 'products' }))}
            {navLink('কৃষকরা', { name: 'farmer', id: 'ali' }, false)}
            {navLink('SuperShop', { name: 'products' }, false)}
            <button
              onClick={() => navigate({ name: 'home' })}
              className="text-sm font-medium text-gray-700 hover:text-brand-primary"
            >
              দাম বোর্ড
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate({ name: 'checkout' })}
              className="relative rounded-lg p-2 text-gray-700 hover:bg-brand-light"
              aria-label="cart"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 4.6A1 1 0 005.6 19H19M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent-orange px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setRoleModalOpen(true)}
              className="btn-primary hidden py-2 text-sm sm:block"
            >
              প্রবেশ করুন
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
              aria-label="menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-brand-light md:hidden">
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLink('পণ্য', { name: 'products' }, isActive({ name: 'products' }))}
              {navLink('কৃষকরা', { name: 'farmer', id: 'ali' }, false)}
              {navLink('SuperShop', { name: 'products' }, false)}
              {navLink('দাম বোর্ড', { name: 'home' }, false)}
              <button
                onClick={() => {
                  setRoleModalOpen(true);
                  setMobileOpen(false);
                }}
                className="btn-primary mt-2 py-2 text-sm"
              >
                প্রবেশ করুন
              </button>
            </div>
          </div>
        )}
      </header>

      {/* mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-gray-200 bg-white py-2 md:hidden">
        <button onClick={() => navigate({ name: 'home' })} className="flex flex-col items-center text-xs text-gray-600">
          <span className="text-lg">🏠</span> Home
        </button>
        <button onClick={() => navigate({ name: 'products' })} className="flex flex-col items-center text-xs text-gray-600">
          <span className="text-lg">🥬</span> পণ্য
        </button>
        <button onClick={() => navigate({ name: 'checkout' })} className="relative flex flex-col items-center text-xs text-gray-600">
          <span className="text-lg">🛒</span> Cart
          {cartCount > 0 && (
            <span className="absolute -right-1 top-0 h-4 w-4 rounded-full bg-accent-orange text-[9px] leading-4 text-white">
              {cartCount}
            </span>
          )}
        </button>
        <button onClick={() => setRoleModalOpen(true)} className="flex flex-col items-center text-xs text-gray-600">
          <span className="text-lg">👤</span> Profile
        </button>
      </nav>
    </>
  );
}
