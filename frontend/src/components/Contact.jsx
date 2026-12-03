import React, { useEffect, useState } from 'react';
import { Mail, Linkedin, ArrowUpRight, Copy, Check, Clock, Globe2 } from 'lucide-react';
import CardGlowBorder from './motion/CardGlowBorder';
import { Magnetic, SectionHeading, Stagger } from './motion/Advanced';

const EMAIL = 'kingstenjones2@gmail.com';
const LINKEDIN_URL = 'https://in.linkedin.com/in/kingsten-jones-646242125';
const MARKETS = ['India', 'Singapore', 'Australia', 'Hong Kong', 'London'];

const useBangaloreTime = () => {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
};

const EmailCard = () => {
  const [copied, setCopied] = useState(false);
  const copy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="contact-tile contact-tile--lime relative overflow-hidden rounded-3xl bg-[#CFEA6B] text-black p-6 lg:p-[clamp(18px,2.6vh,28px)] h-full flex flex-col justify-between min-h-[200px] lg:min-h-[clamp(140px,21vh,200px)] group">
      <div className="flex items-start justify-between">
        <span className="w-11 h-11 rounded-2xl bg-black text-[#CFEA6B] inline-flex items-center justify-center">
          <Mail size={18} />
        </span>
        <button
          type="button"
          onClick={copy}
          className="relative z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/10 hover:bg-black/15 px-3 py-1.5 font-mono text-[11px] transition-colors"
          aria-label="Copy email address"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/55 mb-2">Email</div>
        <a
          href={`mailto:${EMAIL}`}
          data-testid="contact-email"
          className="contact-tile-link font-display font-black text-[18px] sm:text-2xl lg:text-[28px] tracking-tight leading-tight inline-flex items-center gap-2 max-w-full"
        >
          {EMAIL}
          <ArrowUpRight size={22} className="flex-shrink-0 transition-transform duration-300 group-hover:rotate-45" />
        </a>
      </div>
    </div>
  );
};

const Contact = () => {
  const time = useBangaloreTime();

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative bg-[#0a0a09] text-white overflow-hidden pt-16 sm:pt-20 lg:pt-24"
    >
      <div aria-hidden="true" className="contact-glow pointer-events-none absolute inset-0" />
      <div className="relative max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          {/* Left */}
          <div>
            <SectionHeading
              dark
              index="09"
              label="Let's Talk"
              title={[
                { text: 'Hiring an engineering team?' },
                { text: 'Or just curious about the market?', className: 'block text-white/30 mt-1' },
              ]}
            />
            <p className="text-[15px] lg:text-base text-white/60 leading-relaxed max-w-lg mb-8 lg:mb-[clamp(16px,3.5vh,32px)]">
              I&apos;m happy to chat about hiring opportunities, engineering hiring, interview prep,
              mentorship, or anything talent-strategy.
            </p>
            <Magnetic strength={0.18}>
              <a
                href={`mailto:${EMAIL}`}
                className="premium-btn btn-sheen inline-flex items-center gap-2.5 bg-white text-black pl-6 pr-5 py-3.5 rounded-full font-mono text-[13px] hover:bg-[#CFEA6B] transition-colors"
              >
                Start a conversation
                <ArrowUpRight size={14} />
              </a>
            </Magnetic>
          </div>

          {/* Right: bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
            <Stagger index={0} className="sm:col-span-2">
              <EmailCard />
            </Stagger>

            <Stagger index={1}>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-linkedin"
                className="contact-tile premium-card-dark ambient-surface-dark spark-interactive relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 p-6 lg:p-[clamp(16px,2.4vh,24px)] h-full flex flex-col justify-between min-h-[170px] lg:min-h-[clamp(120px,17vh,170px)] group"
              >
                <CardGlowBorder dark />
                <div className="relative z-[4] flex items-start justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-white/[0.06] text-[#CFEA6B] inline-flex items-center justify-center">
                    <Linkedin size={18} />
                  </span>
                  <ArrowUpRight size={18} className="text-white/30 group-hover:text-[#CFEA6B] group-hover:rotate-45 transition-all duration-300" />
                </div>
                <div className="relative z-[4]">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-1.5">LinkedIn</div>
                  <div className="font-mono text-sm text-white/85">/in/kingsten-jones</div>
                </div>
              </a>
            </Stagger>

            <Stagger index={2}>
              <div className="contact-tile relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 p-6 lg:p-[clamp(16px,2.4vh,24px)] h-full flex flex-col justify-between min-h-[170px] lg:min-h-[clamp(120px,17vh,170px)]">
                <div className="flex items-start justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-white/[0.06] text-[#CFEA6B] inline-flex items-center justify-center">
                    <Clock size={18} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/40">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CFEA6B] opacity-60" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#CFEA6B]" />
                    </span>
                    LIVE
                  </span>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-1.5">Bangalore · IST</div>
                  <div className="font-display font-black text-[34px] leading-none tabular-nums">{time}</div>
                </div>
              </div>
            </Stagger>

            <Stagger index={3} className="sm:col-span-2">
              <div className="contact-tile relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 p-5 lg:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Globe2 size={16} className="text-[#CFEA6B]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Hiring across</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MARKETS.map((m) => (
                    <span key={m} className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[11px] text-white/75">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </Stagger>
          </div>
        </div>
      </div>

      {/* Oversized marquee */}
      <div aria-hidden="true" className="relative mt-16 lg:mt-[clamp(24px,6vh,96px)] border-y border-white/5 py-6 lg:py-[clamp(10px,2.4vh,32px)] overflow-hidden">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1, 2].map((k) => (
            <div key={k} className="flex items-center flex-shrink-0">
              {["Let's build great teams", 'AI · Infra · Platform', 'Senior & leadership hiring'].map((t) => (
                <React.Fragment key={t}>
                  <span className="marquee-outline font-display font-black text-5xl sm:text-6xl lg:text-[clamp(52px,9vh,88px)] tracking-tight whitespace-nowrap px-6 lg:px-10">
                    {t}
                  </span>
                  <span className="text-[#CFEA6B] text-3xl lg:text-5xl">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
