import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'products' }
  | { name: 'product'; id: string }
  | { name: 'farmer'; id: string }
  | { name: 'checkout' };

type CartItem = { id: string; qty: number };

type Toast = { id: number; message: string; tone: 'success' | 'info' };

type AppState = {
  route: Route;
  navigate: (route: Route) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  toasts: Toast[];
  showToast: (message: string, tone?: 'success' | 'info') => void;
  roleModalOpen: boolean;
  setRoleModalOpen: (open: boolean) => void;
  pageLoading: boolean;
};

const AppContext = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, '');
  if (h.startsWith('/products/')) return { name: 'product', id: h.slice('/products/'.length) };
  if (h === '/products') return { name: 'products' };
  if (h.startsWith('/farmers/')) return { name: 'farmer', id: h.slice('/farmers/'.length) };
  if (h === '/checkout') return { name: 'checkout' };
  return { name: 'home' };
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'products':
      return '/products';
    case 'product':
      return `/products/${route.id}`;
    case 'farmer':
      return `/farmers/${route.id}`;
    case 'checkout':
      return '/checkout';
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(parseHash);
  const [cart, setCart] = useState<CartItem[]>([{ id: 'tomato', qty: 2 }]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);

  const navigate = useCallback((next: Route) => {
    const hash = routeToHash(next);
    if (window.location.hash.replace(/^#/, '') !== hash) {
      window.location.hash = hash;
    } else {
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setPageLoading(true);
    window.setTimeout(() => setPageLoading(false), 500);
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setPageLoading(true);
      window.setTimeout(() => setPageLoading(false), 500);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (id: string, qty = 1) => {
      setCart((c) => {
        const existing = c.find((i) => i.id === id);
        if (existing) {
          return c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
        }
        return [...c, { id, qty }];
      });
      showToast('পণ্য কার্টে যুক্ত হয়েছে ✅');
    },
    [showToast]
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => {
      if (qty <= 0) return c.filter((i) => i.id !== id);
      return c.map((i) => (i.id === id ? { ...i, qty } : i));
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.id !== id));
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        addToCart,
        setQty,
        removeItem,
        toasts,
        showToast,
        roleModalOpen,
        setRoleModalOpen,
        pageLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
