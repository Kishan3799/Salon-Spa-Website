import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useEffect } from 'react';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Home    from './pages/Home';
import Services from './pages/Services';
import Pricing  from './pages/Pricing';
import BookNow  from './pages/BookNow';
import Contact  from './pages/Contact';

// CSS Reset
import './index.css';

gsap.registerPlugin(ScrollTrigger);

// Sync Lenis with GSAP ScrollTrigger
function LenisScrollTriggerSync() {
  useLenis(({ scroll }) => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
  }, []);

  return null;
}

// Refresh ScrollTrigger on route change
function ScrollTriggerRefresher() {
  const location = useLocation();
  useLayoutEffect(() => {
    // Small delay to let DOM update before refreshing triggers
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return null;
}

function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.4,
        smoothTouch: false,
        syncTouch: false,
        touchInertiaMultiplier: 35,
        wheelMultiplier: 1,
        gestureOrientation: 'vertical',
      }}
    >
      <LenisScrollTriggerSync />
      <Router>
        <ScrollTriggerRefresher />
        <Layout>
          <Routes>
            <Route path="/"        element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing"  element={<Pricing />} />
            <Route path="/book"     element={<BookNow />} />
            <Route path="/contact"  element={<Contact />} />
          </Routes>
        </Layout>
      </Router>
    </ReactLenis>
  );
}

export default App;
