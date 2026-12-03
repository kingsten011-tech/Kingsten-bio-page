import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import CaseStudies from '../components/CaseStudies';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import Photography from '../components/Photography';
import Contact from '../components/Contact';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollReveal from '../components/motion/ScrollReveal';
import AmbientInteraction from '../components/motion/AmbientInteraction';
import AuroraBackground from '../components/motion/AuroraBackground';
import SparkProvider from '../components/motion/SparkProvider';
import { GrainOverlay, ScrollProgress } from '../components/motion/Advanced';
import { useSectionScroll } from '../hooks/useSectionScroll';

const SNAP_SECTIONS = '#hero, main section[id], footer';

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);
  useSectionScroll(SNAP_SECTIONS);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page scroll-flow-page">
      <ScrollProgress />
      <AuroraBackground />
      <GrainOverlay />
      <AmbientInteraction />
      <SparkProvider />
      <Header scrolled={scrolled} />
      <main className="relative z-[1]">
        <Hero />
        <ScrollReveal y={12} delay={0}>
          <About />
        </ScrollReveal>
        <ScrollReveal y={14} delay={50}>
          <Experience />
        </ScrollReveal>
        <ScrollReveal y={14} delay={80}>
          <Projects />
        </ScrollReveal>
        <ScrollReveal y={14} delay={110}>
          <CaseStudies />
        </ScrollReveal>
        <ScrollReveal y={12} delay={140}>
          <Skills />
        </ScrollReveal>
        <ScrollReveal y={12} delay={185}>
          <Photography />
        </ScrollReveal>
        <ScrollReveal y={12} delay={170}>
          <Certifications />
        </ScrollReveal>
        <ScrollReveal y={14} delay={200}>
          <Contact />
        </ScrollReveal>
      </main>
      <ScrollReveal y={10} delay={0}>
        <Footer />
      </ScrollReveal>
    </div>
  );
};

export default LandingPage;
