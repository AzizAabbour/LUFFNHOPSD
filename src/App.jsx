import { useState, useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import YoutubeShowcase from './components/YoutubeShowcase';
import InstagramReels from './components/InstagramReels';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Process from './components/Process';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';


export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ScrollToTop />

      {loading && <Loader onComplete={handleLoaderComplete} />}
      <div
        className={`app-container ${loading ? 'loading' : 'loaded'}`}
      >
        <Navbar />
        <Hero />
        <Stats />
        <YoutubeShowcase />
        <InstagramReels />
        <Features />
        <Pricing />
        <Process />
        <Reviews />
        <Footer />
      </div>
    </>
  );
}
