import React from 'react';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const ContactLink = ({ icon: Icon, label, href, testId }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    data-testid={testId}
    className="premium-link premium-card-dark ambient-surface-dark spark-interactive flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-4 group"
  >
    <Icon size={18} className="text-[#CFEA6B] flex-shrink-0" />
    <span className="font-mono text-sm text-white/85 flex-1">{label}</span>
    <ArrowUpRight
      size={16}
      className="text-white/30 group-hover:text-white group-hover:rotate-12 transition-all"
    />
  </a>
);

const Contact = () => {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="site-section bg-[#0a0a09] text-white"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10">
        <div>
          <div className="font-mono text-xs text-[#CFEA6B] mb-5">// Let&apos;s Talk</div>
          <h2 className="font-display font-black text-[2rem] sm:text-3xl md:text-4xl lg:text-[48px] leading-[1.05] tracking-tight mb-2">
            Hiring an engineering team?
          </h2>
          <p className="font-display font-black text-2xl md:text-3xl lg:text-[40px] leading-[1.05] tracking-tight text-white/30 mb-8">
            Or just curious about the market?
          </p>
          <p className="text-sm lg:text-base text-white/60 leading-relaxed max-w-lg mb-10">
            I&apos;m happy to chat about hiring opportunities, engineering hiring, interview prep,
            mentorship, or anything talent-strategy.
          </p>

          <div className="space-y-3 max-w-md">
            <ContactLink
              icon={Mail}
              label="kingstenjones2@gmail.com"
              href="mailto:kingstenjones2@gmail.com"
              testId="contact-email"
            />
            <ContactLink
              icon={Linkedin}
              label="linkedin.com/in/kingsten-jones"
              href="https://in.linkedin.com/in/kingsten-jones-646242125"
              testId="contact-linkedin"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;