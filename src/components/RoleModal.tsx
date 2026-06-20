import { useApp } from '../store';

export function RoleModal() {
  const { roleModalOpen, setRoleModalOpen, showToast, navigate } = useApp();
  if (!roleModalOpen) return null;

  const choose = (role: 'buyer' | 'farmer') => {
    showToast('স্বাগতম! Demo mode-এ লগইন হয়েছে ✅');
    setRoleModalOpen(false);
    if (role === 'buyer') navigate({ name: 'products' });
    else navigate({ name: 'farmer', id: 'ali' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in"
      onClick={() => setRoleModalOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div className="mb-1 text-3xl">🌾</div>
          <h3 className="text-xl font-bold text-brand-dark">হাটবাজারে স্বাগতম</h3>
          <p className="mt-1 text-sm text-gray-500">আপনি কীভাবে প্রবেশ করতে চান?</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            onClick={() => choose('buyer')}
            className="flex flex-col items-center gap-2 rounded-2xl border-2 border-brand-light bg-brand-light p-5 transition-all hover:border-brand-primary hover:bg-white hover:shadow-lg"
          >
            <span className="text-4xl">🛒</span>
            <span className="font-semibold text-brand-dark">ক্রেতা</span>
            <span className="text-xs text-gray-500">হিসেবে প্রবেশ</span>
          </button>
          <button
            onClick={() => choose('farmer')}
            className="flex flex-col items-center gap-2 rounded-2xl border-2 border-brand-light bg-brand-light p-5 transition-all hover:border-brand-primary hover:bg-white hover:shadow-lg"
          >
            <span className="text-4xl">🌾</span>
            <span className="font-semibold text-brand-dark">কৃষক</span>
            <span className="text-xs text-gray-500">হিসেবে যোগ দিন</span>
          </button>
        </div>

        <button
          onClick={() => setRoleModalOpen(false)}
          className="mt-5 w-full rounded-xl py-2 text-sm font-medium text-gray-500 hover:bg-gray-100"
        >
          বাতিল
        </button>
      </div>
    </div>
  );
}
