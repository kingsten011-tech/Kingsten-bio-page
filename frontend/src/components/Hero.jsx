import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { CountUp, Magnetic, RevealText } from './motion/Advanced';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import HeroGlassLight from './motion/HeroGlassLight';
import CardGlowBorder from './motion/CardGlowBorder';
import { scrollToElement } from '../hooks/useSectionScroll';

const TERMINAL_CMD = 'whoami --role="recruiter" --years=8';

const TERMINAL_LINES = [
  <div key="o">{'{'}</div>,
  <div key="n" className="pl-4">
    <span className="text-[#CFEA6B]">"name"</span>: <span className="text-amber-200">"Kingsten Jones"</span>,
  </div>,
  <div key="r" className="pl-4">
    <span className="text-[#CFEA6B]">"role"</span>: <span className="text-amber-200">"Tech Hiring Specialist"</span>,
  </div>,
  <div key="y" className="pl-4">
    <span className="text-[#CFEA6B]">"yoe"</span>: <span className="text-orange-300">8</span>,
  </div>,
  <div key="f" className="pl-4">
    <span className="text-[#CFEA6B]">"focus"</span>: [<span className="text-amber-200">"AI/ML"</span>, <span className="text-amber-200">"Infra"</span>,
  </div>,
  <div key="f2" className="pl-8">
    <span className="text-amber-200">"Product Hiring"</span>, <span className="text-amber-200">"Eng Structure"</span>,
  </div>,
  <div key="f3" className="pl-8">
    <span className="text-amber-200">"Leadership"</span>],
  </div>,
  <div key="m" className="pl-4">
    <span className="text-[#CFEA6B]">"markets"</span>: <span className="text-orange-300">5</span>
  </div>,
  <div key="c">{'}'}</div>,
];

const TerminalWindow = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [typed, setTyped] = useState(reducedMotion ? TERMINAL_CMD.length : 0);
  const [lines, setLines] = useState(reducedMotion ? TERMINAL_LINES.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setTyped(TERMINAL_CMD.length);
      setLines(TERMINAL_LINES.length);
      return undefined;
    }
    let i = 0;
    let lineTimer;
    let typeTimer;
    const startDelay = window.setTimeout(function typeNext() {
      i += 1;
      setTyped(i);
      if (i < TERMINAL_CMD.length) {
        typeTimer = window.setTimeout(typeNext, 38 + Math.random() * 40);
      } else {
        let l = 0;
        lineTimer = window.setInterval(() => {
          l += 1;
          setLines(l);
          if (l >= TERMINAL_LINES.length) window.clearInterval(lineTimer);
        }, 85);
      }
    }, 700);
    return () => {
      window.clearTimeout(startDelay);
      window.clearTimeout(typeTimer);
      window.clearInterval(lineTimer);
    };
  }, [reducedMotion]);

  const done = lines >= TERMINAL_LINES.length;

  return (
    <div data-testid="hero-terminal" className="terminal-shell premium-card-dark ambient-surface-dark spark-interactive relative bg-[#121210] border border-white/10 rounded-2xl overflow-hidden w-full max-w-md mx-auto">
      <CardGlowBorder dark />
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FEBC2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28C840]"></div>
        </div>
        <span className="font-mono text-xs text-white/40 ml-2">~ /kingsten</span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] text-white/35">
          <span className={`w-1.5 h-1.5 rounded-full ${done ? 'bg-[#28C840]' : 'bg-[#FEBC2E] animate-pulse'}`} />
          {done ? 'ready' : 'running'}
        </span>
      </div>
      <div className="p-5 font-mono text-[12px] leading-relaxed min-h-[262px] lg:min-h-[clamp(200px,30vh,262px)]">
        <div className="text-white/60 mb-3" aria-label={`$ ${TERMINAL_CMD}`}>
          <span className="text-[#CFEA6B]">$</span>{' '}
          <span aria-hidden="true">{TERMINAL_CMD.slice(0, typed)}</span>
          {!done && <span className="terminal-caret" aria-hidden="true" />}
        </div>
        <div className="text-white/90 space-y-1">
          {TERMINAL_LINES.slice(0, lines).map((line) => (
            <div key={line.key} className="terminal-line">{line}</div>
          ))}
          {done && (
            <div className="pt-2 text-white/40">
              <span className="text-[#CFEA6B]">$</span> <span className="terminal-caret" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ value, suffix = '', label }) => (
  <div className="premium-card ambient-surface spark-interactive relative overflow-hidden bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-4 backdrop-blur-sm">
    <CardGlowBorder />
    <div className="font-display text-2xl md:text-[28px] font-black text-white leading-none mb-2">
      <CountUp value={value} suffix={suffix} />
    </div>
    <div className="font-mono text-[9px] tracking-widest text-white/50 uppercase">{label}</div>
  </div>
);

const LOGOS = [
  { type: 'icon', name: 'Atlassian', slug: 'atlassian', color: '0052CC', textColor: '#0052CC' },
  { type: 'icon', name: 'Postman', slug: 'postman', color: 'FF6C37', textColor: '#FF6C37' },
  { type: 'google', name: 'Google' },
  { type: 'image', name: 'Oracle', src: '/images/oracle.png', height: 'h-10' },
  { type: 'image', name: 'Thoughtworks', src: '/images/thoughtworks.png', height: 'h-9' },
  { type: 'image', name: 'The Trade Desk', src: '/images/tradedesk.png', height: 'h-11' },
];

const LogoItem = ({ logo }) => {
  if (logo.type === 'wordmark') {
    return (
      <div className="flex items-center h-10 px-5 flex-shrink-0">
        <span className={logo.className}>{logo.name}</span>
      </div>
    );
  }
  if (logo.type === 'image') {
    return (
      <div className="flex items-center h-10 px-5 flex-shrink-0">
        <img
          src={logo.src}
          alt={logo.name}
          className={`${logo.height} w-auto object-contain ${logo.rounded ? 'rounded-md' : ''}`}
          loading="lazy"
        />
      </div>
    );
  }
  if (logo.type === 'google') {
    return (
      <div className="flex items-center gap-2.5 h-10 px-5 flex-shrink-0">
        <svg viewBox="0 0 48 48" className="h-7 w-7">
          <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84a10.12 10.12 0 0 1-4.4 6.64v5.52h7.1c4.16-3.83 6.58-9.47 6.58-16.17Z"/>
          <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.55-5.33l-7.1-5.52a13.5 13.5 0 0 1-20.13-7.07h-7.34v5.7A22 22 0 0 0 24 46Z"/>
          <path fill="#FBBC05" d="M10.32 28.08a13.21 13.21 0 0 1 0-8.16v-5.7H2.98a22 22 0 0 0 0 19.56l7.34-5.7Z"/>
          <path fill="#EA4335" d="M24 9.92c3.23 0 6.13 1.11 8.41 3.3l6.3-6.3A22 22 0 0 0 24 2C15.46 2 8.07 6.9 4.36 14.22l7.34 5.7A13.16 13.16 0 0 1 24 9.92Z"/>
        </svg>
        <span className="font-medium text-xl tracking-tight text-white/85" style={{ fontFamily: 'Arial, sans-serif' }}>
          Google
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2.5 h-10 px-5 flex-shrink-0">
      <img
        src={`/images/${logo.slug}.svg`}
        alt={logo.name}
        className="h-7 w-7 object-contain"
        loading="lazy"
      />
      <span className="font-bold text-xl tracking-tight" style={{ color: logo.textColor }}>
        {logo.name}
      </span>
    </div>
  );
};

const CompanyLogos = () => {
  // Duplicate the logos to create the infinite marquee effect
  const marqueeLogos = [...LOGOS, ...LOGOS, ...LOGOS];
  return (
    <div className="mt-16 lg:mt-[clamp(20px,6vh,80px)]">
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Trusted by teams at</span>
        <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
      </div>
      <div
        data-testid="company-marquee"
        className="logo-marquee relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="flex gap-4 sm:gap-8 animate-marquee">
          {marqueeLogos.map((logo, i) => (
            <LogoItem key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const reducedMotion = usePrefersReducedMotion();
  const scrollTo = (id) =>
    scrollToElement(document.getElementById(id), { immediate: reducedMotion });

  // Gentle parallax: the right-hand column drifts up slower than the page.
  const { scrollY } = useScroll();
  const panelY = useTransform(scrollY, [0, 700], [0, reducedMotion ? 0 : -50]);

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative bg-[#0a0a09] pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pt-36 lg:pb-16 overflow-hidden"
    >
      <HeroGlassLight />
      <div aria-hidden="true" className="hero-grid absolute inset-0 z-[2] pointer-events-none" />
      <div aria-hidden="true" className="hero-lime-orb absolute z-[1] pointer-events-none" />

      <div className="max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10 relative z-10">
        {/* Status pill */}
        <div className="hero-reveal inline-flex items-center gap-2.5 bg-white/[0.04] border border-white/10 rounded-full pl-2 pr-3.5 py-1.5 mb-10 lg:mb-[clamp(16px,4vh,40px)] backdrop-blur-sm shadow-[0_8px_24px_-16px_rgba(10,10,9,0.25)]">
          <span className="relative flex h-2 w-2 ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CFEA6B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CFEA6B]"></span>
          </span>
          <span className="font-mono text-[11px] text-white/70">Open to Talk Talent Strategy</span>
          <span className="hidden sm:inline font-mono text-[11px] text-white/30">·</span>
          <span className="hidden sm:inline font-mono text-[11px] text-white/50">Senior Recruiter @ Atlassian</span>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-start">
          <div className="hero-reveal hero-reveal-delay-1">
            <div className="hero-hello font-mono text-xs text-white/45 mb-5 lg:mb-[clamp(10px,2vh,20px)]">// Hello, World</div>

            <h1 className="font-display font-black text-white leading-[0.95] tracking-tight mb-8 lg:mb-[clamp(16px,3.5vh,32px)]">
              <RevealText
                as="span"
                text="Kingsten Jones."
                className="block text-[44px] sm:text-[60px] lg:text-[clamp(54px,8.4vh,76px)] leading-[0.95] tracking-[-0.03em]"
                delay={0.15}
              />
              <RevealText
                as="span"
                text="I hire the teams building"
                className="block text-[24px] sm:text-[30px] lg:text-[clamp(30px,4.7vh,42px)] text-white/30 mt-4 lg:mt-[clamp(8px,1.6vh,16px)] leading-[1.08]"
                delay={0.35}
                stagger={0.035}
              />
              <RevealText
                as="span"
                text="AI, infrastructure, and"
                className="block text-[24px] sm:text-[30px] lg:text-[clamp(30px,4.7vh,42px)] mt-1 leading-[1.08]"
                delay={0.5}
                stagger={0.035}
              />
              <span className="relative block w-fit mt-1">
                <RevealText
                  as="span"
                  text="large-scale software systems."
                  className="relative z-10 block text-[24px] sm:text-[30px] lg:text-[clamp(30px,4.7vh,42px)] leading-[1.12]"
                  delay={0.62}
                  stagger={0.035}
                />
{reducedMotion ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 lg:-bottom-1 h-2 lg:h-3 bg-[#CFEA6B] -z-0 -rotate-1 rounded-sm"
                  />
                ) : (
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 lg:-bottom-1 h-2 lg:h-3 bg-[#CFEA6B] -z-0 -rotate-1 origin-left rounded-sm"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </span>
            </h1>

            <p className="text-[15px] lg:text-base text-white/70 max-w-xl leading-relaxed mb-9 lg:mb-[clamp(18px,4vh,36px)]">
              Building engineering teams across India, Singapore, Australia, Hong Kong &amp; London.
              Currently building specialty teams at <span className="font-semibold text-white">Atlassian</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-7 lg:mb-[clamp(12px,2.6vh,28px)]">
              <Magnetic>
                <button
                  onClick={() => scrollTo('experience')}
                  data-testid="see-journey-btn"
                  className="premium-btn premium-btn-lime btn-sheen inline-flex items-center gap-2.5 bg-[#CFEA6B] text-black hover:bg-white pl-6 pr-5 py-3.5 rounded-full font-mono text-[13px] group"
                >
                  See the Journey
                  <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
                </button>
              </Magnetic>
              <button
                onClick={() => scrollTo('projects')}
                className="premium-link inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-mono text-[13px] text-white/70 hover:text-white border border-white/10 hover:border-white/30 bg-white/[0.04] backdrop-blur-sm group"
              >
                What I&apos;ve built
                <ArrowUpRight size={13} className="group-hover:rotate-45 transition-transform duration-300" />
              </button>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[12px] text-white/60">
              <MapPin size={13} />
              Bangalore, India
            </div>
          </div>

          <motion.div style={{ y: panelY }} className="hero-reveal hero-reveal-delay-2 space-y-3">
            <TerminalWindow />
            <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
              <StatBox value={8} suffix="+" label="Years" />
              <StatBox value={250} suffix="+" label="Hires" />
              <StatBox value={5} label="Markets" />
            </div>
          </motion.div>
        </div>

        <div className="hero-reveal hero-reveal-delay-3">
          <CompanyLogos />
        </div>
      </div>

    </section>
  );
};

export default Hero;
