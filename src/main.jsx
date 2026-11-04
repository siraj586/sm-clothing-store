/* eslint-disable react-refresh/only-export-components -- main.jsx نقطة البداية وما بيصدّر شي */
import React, { lazy, Suspense, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/NavBar';
import Hero from './components/Hero';
import TrendingProducts from './components/TrendingProducts';
import NewArrivals from './components/NewArrivals';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { ShopProvider } from './context/ShopContext';
import { AuthProvider } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import PageWrapper from './components/PageWrapper';
import FloatingButtons from './components/FloatingButtons';
import LoadingScreen from './components/LoadingScreen';
import SummerSpring from './components/summer&spring';
import BottomNav from './components/BottomNav';
import DemoBanner from './components/DemoBanner';
import RouteEffects from './components/RouteEffects';

// الصفحات دي بتتحمل لما المستخدم يفتحها بس، عشان الصفحة الرئيسية تفتح أسرع
const AllProducts = lazy(() => import('./pages/AllProducts'));
const Cart = lazy(() => import('./pages/Cart'));
const Favorites = lazy(() => import('./pages/Favorites'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Checkout = lazy(() => import('./pages/Checkout'));
const HomeProductDetail = lazy(() => import('./pages/HomeProductDetail'));
const MenProducts = lazy(() => import('./pages/MenProducts'));
const WomenProducts = lazy(() => import('./pages/WomenProducts'));
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'));
const NotFound = lazy(() => import('./pages/NotFound'));

// شاشة التحميل بتظهر مرة وحدة بكل زيارة، مش مع كل تحديث للصفحة
const INTRO_KEY = 'introSeen';

const introSeen = () => {
  try { return sessionStorage.getItem(INTRO_KEY) === '1'; }
  catch { return false; }
};

const rememberIntro = () => {
  try { sessionStorage.setItem(INTRO_KEY, '1'); }
  catch { /* التخزين ممكن يكون محظور، والشاشة بتظهر مرة تانية بس */ }
};

const App = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const [loading, setLoading] = useState(() => !introSeen());

  const finishIntro = () => {
    rememberIntro();
    setLoading(false);
  };

  return (
    <React.StrictMode>
      <AuthProvider>
        <ShopProvider>
          {/* Loading Screen */}
          {loading && <LoadingScreen onDone={finishIntro} />}

          {/* Main App */}
          <div
            className="transition-opacity duration-500"
            style={{ opacity: loading ? 0 : 1 }}
          >
            <BrowserRouter>
              <RouteEffects />
              <DemoBanner />
              <Navbar onAuthOpen={() => setAuthOpen(true)} />
              <Suspense fallback={<div className="min-h-screen bg-white dark:bg-gray-900" />}>
              <Routes>
                <Route path="/" element={
                  <PageWrapper>
                    <>
                      <Hero ready={!loading} />
                      <TrendingProducts />
                      <SummerSpring />
                      <NewArrivals />
                      <Testimonials />
                    </>
                  </PageWrapper>
                } />
                <Route path="/all-products" element={<PageWrapper><AllProducts /></PageWrapper>} />
                <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
                <Route path="/favorites" element={<PageWrapper><Favorites /></PageWrapper>} />
                <Route path="/product/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
                <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
                <Route path="/home-product/:id" element={<PageWrapper><HomeProductDetail /></PageWrapper>} />
                <Route path="/men" element={<PageWrapper><MenProducts /></PageWrapper>} />
                <Route path="/women" element={<PageWrapper><WomenProducts /></PageWrapper>} />
                <Route path="/order-confirmation" element={<PageWrapper><OrderConfirmation /></PageWrapper>} />
                <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
              </Routes>
              </Suspense>
              <Footer />
              <FloatingButtons />
              <BottomNav />
              <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
            </BrowserRouter>
          </div>
        </ShopProvider>
      </AuthProvider>
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
