import { BottomBar } from './components/BottomBar';
import { Footer } from './components/Footer';
import { GoldCursor } from './components/GoldCursor';
import { Header } from './components/Header';
import { About } from './pages/About';
import { Article } from './pages/Article';
import { Blog } from './pages/Blog';
import { Clients } from './pages/Clients';
import { ClientStory } from './pages/ClientStory';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Policy } from './pages/Policy';
import { Reviews } from './pages/Reviews';
import { ServicePage } from './pages/ServicePage';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { prefersCalm } from './lib/links';

export function App() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [ink, setInk] = useState(0);
  const now = useRef(shown.pathname);

  // a gold drop covers the screen, then the next page appears
  useEffect(() => {
    if (location.pathname === now.current) return;
    now.current = location.pathname;
    const swap = () => {
      setShown(location);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    if (prefersCalm()) return swap();
    setInk((n) => n + 1);
    const t = setTimeout(swap, 430);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <>
      <div id="wipe" key={ink} className={ink ? 'go' : undefined} aria-hidden="true">
        <i className="bg-soft absolute h-2.5 w-2.5 [transform:scale(0)] rounded-[50%]" />
        <img className="relative w-11.5 opacity-0" src="/img/i_drop.webp" alt="" />
      </div>
      <Header />
      <GoldCursor />
      <main>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServicePage />} />
          <Route path="/work" element={<Work />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:id" element={<ClientStory />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Policy name="privacy-policy" title="Privacy *policy*" />} />
          <Route
            path="/terms-and-conditions"
            element={<Policy name="terms-and-conditions" title="Terms and *conditions*" />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BottomBar />
    </>
  );
}
