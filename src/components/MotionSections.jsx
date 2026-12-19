import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import About from './About';
import Services from './Services';
import Projects from './Projects';
import Skills from './Skills';
import Experience from './Experience';
import Process from './Process';
import FAQ from './FAQ';
import Contact from './Contact';

export default function MotionSections({ selectedService, onSelectService }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <About />
        <Services onSelectService={onSelectService} />
        <Projects />
        <Skills />
        <Experience />
        <Process />
        <FAQ />
        <Contact selectedService={selectedService} />
      </MotionConfig>
    </LazyMotion>
  );
}
