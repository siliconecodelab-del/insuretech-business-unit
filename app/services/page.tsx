import Link from 'next/link';
import { ArrowRight, Layers, Zap, Bot, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services — Core Migration, Claims, Underwriting & R&D | Hermes',
  description:
    'From legacy system migration to fully automated claims adjudication. We assemble and operate the SOPs that power modern insurers.',
};

const services = [
  {
    icon: Layers,
    title: 'Core System Migration & Deployment',
    description: 'From legacy tools to modern, scalable infrastructure. We design and implement your full insurance revenue engine. App integrations turn disconnected rating engines and CRMs into one seamless system.',
    details: [
      'Full legacy system audit and data mapping',
      'Open-source policy engine configuration (Socotra)',
      'API-first integration layer design',
      'Zero-downtime migration execution',
    ],
  },
  {
    icon: Zap,
    title: 'Insurance Claim Adjudication',
    description: 'We fully automate the SOPs required to intake, adjudicate, and process claims using Hermes agents.',
    details: [
      'Automated FNOL ingestion and validation',
      'Fraud scoring and coverage verification',
      'Payout orchestration via API',
      'Clean escalation with full context summary',
    ],
  },
  {
    icon: Bot,
    title: 'Policy & Loan Underwriting',
    description: 'End-to-end automated underwriting flows, from data extraction to final decision.',
    details: [
      'Digital application interception and parsing',
      'External data enrichment (property, credit, etc.)',
      'Underwriting SOP execution and scoring',
      'Automated policy issuance and PDF generation',
    ],
  },
  {
    icon: ArrowUpRight,
    title: 'Research & Development',
    description: 'We engineer the backend data models and rating logic needed to launch entirely new lines of business rapidly.',
    details: [
      'Rating manual ingestion and schema mapping',
      'Product configuration code generation',
      'Quoting API endpoint deployment',
      'End-to-end LOB launch in weeks, not months',
    ],
  },
];

const stack = [
  { name: 'Socotra', role: 'Open-source policy engine' },
  { name: 'Claude', role: 'AI reasoning engine' },
  { name: 'n8n', role: 'Workflow automation' },
  { name: 'Hermes', role: 'Agentic orchestration' },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#101820] text-white overflow-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_#296a7d_54.81%,_transparent_100%)] opacity-40 blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Nav */}
        <header className="flex items-center justify-between max-w-[1320px] mx-auto px-6 py-5">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#4a4af4] flex items-center justify-center">
              <span className="text-white text-[14px] font-medium font-[var(--font-display)]">H</span>
            </div>
            <span className="text-[14px] font-medium text-white font-[var(--font-display)] tracking-[0.25px]">Hermes</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-[14px] text-white font-[var(--font-display)]">Services</Link>
            <Link href="/architecture" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Architecture</Link>
            <Link href="/outcomes" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Outcomes</Link>
            <Link href="/form" className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#101820] text-[14px] font-medium font-[var(--font-display)] hover:bg-[#9cadfc] transition-all duration-200">
              Book an Audit
            </Link>
          </nav>
        </header>

        {/* Hero */}
        <section className="max-w-[1320px] mx-auto px-6 pt-20 pb-24 text-center">
          <h1 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] md:text-[76px] lg:text-[80px] leading-[1.1] tracking-[-3.2px] mb-6 max-w-5xl mx-auto">
            <span className="block text-white">Core Services</span>
          </h1>
          <p className="max-w-2xl mx-auto text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] mb-10 font-[var(--font-body)]">
            From legacy audit to full operational autonomy. We assemble and operate the
            SOPs that power modern insurers — policy administration, underwriting, claims,
            and the stack that automates them.
          </p>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Services */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <div className="space-y-12">
            {services.map(({ icon: Icon, title, description, details }, i) => (
              <div
                key={title}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
              >
                <div className={`p-8 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_76px_rgba(156,173,252,0.15)] transition-all duration-300 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="w-11 h-11 rounded-[16px] bg-[#4a4af4]/10 border border-[#4a4af4]/30 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#9cadfc]" />
                  </div>
                  <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-4">{title}</h2>
                  <p className="text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)]">{description}</p>
                </div>
                <div className={`p-8 rounded-[24px] bg-[#0c0c14] border border-white/10 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="font-[var(--font-display)] font-medium text-[15px] leading-[1.73] text-[#9cadfc] mb-6 uppercase tracking-[0.5px]">What We Deliver</h3>
                  <ul className="space-y-4">
                    {details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#4a4af4] mt-2 flex-shrink-0" />
                        <span className="text-[14px] text-[#bbbdbe] font-[var(--font-body)] leading-[1.43]">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Stack */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-16">
            The AI-Native Core Stack
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stack.map(({ name, role }) => (
              <div
                key={name}
                className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 text-center hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300"
              >
                <div className="font-[var(--font-display)] font-light text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{name}</div>
                <p className="text-[12px] text-[#9f9f9f] font-[var(--font-display)] tracking-[0.25px]">{role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="relative p-10 rounded-[24px] bg-[#0c0c14] border border-[#9cadfc]/20 shadow-[0_0_76px_rgba(156,173,252,0.15)] overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_transparent_80%)] opacity-20" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-3">
                Ready to get started?
              </h2>
              <p className="text-[#9f9f9f] mb-8 max-w-lg mx-auto text-[18px] leading-[1.17] font-[var(--font-body)]">
                Book a core architecture audit and we&apos;ll map your path from legacy to autonomous.
              </p>
              <Link
                href="/form"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#101820] font-medium text-[15px] leading-[1.73] font-[var(--font-display)] shadow-none hover:bg-[#9cadfc] hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] transition-all duration-200"
              >
                Book a Core Architecture Audit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#101820] py-[60px] px-6">
          <div className="max-w-[1320px] mx-auto">
            <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50 mb-6" />
            <p className="text-[12px] text-[#6d6e71] font-[var(--font-display)] tracking-[0.25px]">
              © {new Date().getFullYear()} Hermes. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
