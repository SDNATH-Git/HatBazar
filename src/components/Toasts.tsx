import { useApp } from '../store';

export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-6">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-slide-in rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${
            t.tone === 'success' ? 'bg-brand-primary' : 'bg-gray-900'
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
