import { AppProvider, useApp } from './store';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toasts } from './components/Toasts';
import { RoleModal } from './components/RoleModal';
import { LandingPage } from './pages/LandingPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FarmerPage } from './pages/FarmerPage';
import { CheckoutPage } from './pages/CheckoutPage';

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-light border-t-brand-primary" />
        <p className="text-sm text-gray-500">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}

function Router() {
  const { route, pageLoading } = useApp();

  return (
    <div className="animate-fade-in" key={route.name + ('id' in route ? route.id : '')}>
      {pageLoading && <PageLoader />}
      {!pageLoading && (
        <>
          {route.name === 'home' && <LandingPage />}
          {route.name === 'products' && <ProductsPage />}
          {route.name === 'product' && <ProductDetailPage id={route.id} />}
          {route.name === 'farmer' && <FarmerPage id={route.id} />}
          {route.name === 'checkout' && <CheckoutPage />}
        </>
      )}
    </div>
  );
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
      <Toasts />
      <RoleModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
