import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Capabilities from './components/Capabilities';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import TrustStrip from './components/TrustStrip';
import VideoIntro from './components/VideoIntro';
import CtaBand from './components/CtaBand';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import useProducts from './hooks/useProducts';
import useReveal from './hooks/useReveal';

const Admin = lazy(() => import('./admin/Admin'));

const isAdminRoute = () => window.location.hash.startsWith('#/admin');

export default function App() {
  const [admin, setAdmin] = useState(isAdminRoute);
  const data = useProducts();
  const [quoteProduct, setQuoteProduct] = useState('');

  useEffect(() => {
    const onHash = () => {
      const a = isAdminRoute();
      setAdmin(a);
      if (a) window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useReveal(`${admin}-${data.products.length}`);

  const handleQuote = useCallback((name) => {
    setQuoteProduct(name);
    document.getElementById('form-lien-he')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => document.getElementById('cf-name')?.focus({ preventScroll: true }), 600);
  }, []);

  if (admin) {
    return (
      <Suspense fallback={<div className="admin admin--center">Đang tải…</div>}>
        <Admin />
      </Suspense>
    );
  }

  return (
    <>
      <a className="skip" href="#main">Bỏ qua điều hướng</a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <VideoIntro />
        <Products data={data} onQuote={handleQuote} />
        <Capabilities data={data} />
        <Gallery />
        <CtaBand />
        <Contact data={data} product={quoteProduct} onProductChange={setQuoteProduct} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
