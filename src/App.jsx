import { lazy, Suspense, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

const MotionSections = lazy(() => import('./components/MotionSections'));

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#14141A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#FF8A50] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#14141A]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />

        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          <MotionSections
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
