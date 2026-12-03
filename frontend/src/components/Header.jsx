import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Magnetic, useActiveSection } from './motion/Advanced';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { scrollToElement } from '../hooks/useSectionScroll';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'case-studies', label: 'Problems Solved' },
  { id: 'skills', label: 'Skills' },
  { id: 'photography', label: 'Street Photographer' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = navItems.map((n) => n.id);

const Header = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      scrollToElement(element, { immediate: reducedMotion });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      data-testid="site-header"
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none"
    >
      <nav
        className={`site-nav pointer-events-auto max-w-[1680px] mx-auto flex items-center justify-between gap-4 rounded-full pl-2 pr-2 py-2 transition-all duration-500 ease-out ${
          scrolled || mobileMenuOpen ? 'site-nav--floating' : ''
        }`}
      >
        <button
          data-testid="brand-logo"
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-3 group rounded-full pr-2"
          aria-label="Back to top"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#CFEA6B] ring-offset-2 ring-offset-[#0a0a09]">
            <img src="/images/profile.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="font-mono text-[14px] tracking-tight whitespace-nowrap lg:hidden xl:block">
            <span className="text-white">kingsten-jones</span>
            <span className="text-white/45">.bio</span>
          </div>
        </button>

        {/* Desktop menu with sliding active indicator */}
        <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.05] p-1">
          {navItems.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                data-testid={`nav-${id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative font-mono text-[12.5px] whitespace-nowrap px-2.5 xl:px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
                  isActive ? 'text-black' : 'text-white/55 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-[#CFEA6B] shadow-[0_6px_18px_-8px_rgba(125,175,21,0.6)]"
                    transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-[1]">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <Magnetic strength={0.2}>
            <button
              onClick={() => scrollToSection('contact')}
              data-testid="get-in-touch-btn"
              className="premium-btn premium-btn-lime btn-sheen inline-flex items-center gap-2 bg-[#CFEA6B] text-black hover:bg-white whitespace-nowrap pl-5 pr-4 py-2.5 rounded-full font-mono text-[12.5px] hover:gap-3"
            >
              Get In Touch
              <ArrowUpRight size={14} />
            </button>
          </Magnetic>
        </div>

        <button
          className="lg:hidden w-10 h-10 rounded-full bg-[#CFEA6B] text-black inline-flex items-center justify-center"
          onClick={() => setMobileMenuOpen((o) => !o)}
          data-testid="mobile-menu-toggle"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden pointer-events-auto mt-2 mx-auto max-w-[1680px] rounded-3xl site-nav--floating p-3"
          >
            <div className="flex flex-col">
              {navItems.map(({ id, label }, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.25 }}
                  onClick={() => scrollToSection(id)}
                  className={`flex items-center justify-between font-display font-bold text-xl text-left px-4 py-3 rounded-2xl ${
                    active === id ? 'bg-[#CFEA6B] text-black' : 'text-white/80 hover:bg-white/[0.05]'
                  }`}
                >
                  {label}
                  <span className="font-mono text-[11px] text-white/45">0{i + 1}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
