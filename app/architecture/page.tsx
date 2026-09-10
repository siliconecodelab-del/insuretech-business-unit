import Link from 'next/link';
import { ArrowRight, Layers, Bot, Workflow, Database, Cloud, Code } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI-Native Architecture — The Agentic Core Stack | Hermes',
  description:
    'Instead of legacy monoliths, we integrate open-source policy engines, AI reasoning engines, automation engines, and best-in-class UI modules into a flexible, API-first data model.',
};

const stackLayers = [
  {
    icon: Layers,
    layer: 'Policy Engine',
    name: 'Socotra',
    description: 'Open-source, cloud-native policy administration. Flexible data model: Policyholder → Policy → Exposure → Peril. No vendor lock-in.',
    color: '#4a4af4',
  },
  {
    icon: Bot,
    layer: 'AI Reasoning',
    name: 'Claude',
    description: 'Natural-language understanding of underwriting guidelines, rating manuals, and claims documents. The intelligence layer that reads, reasons, and decides.',
    color: '#9cadfc',
  },
  {
    icon: Workflow,
    layer: 'Automation',
    name: 'n8n',
    description: 'Visual workflow orchestration for task routing, data enrichment, API calls, and multi-step business processes. Self-hosted, open-source.',
    color: '#2abc7a',
  },
  {
    icon: Database,
    layer: 'Data Model',
    name: 'API-First',
    description: 'Clean, structured data model where real relationships exist. Every record means something. Built for the agentic era.',
    color: '#ffca61',
  },
  {
    icon: Cloud,
    layer: 'Infrastructure',
    name: 'Cloud-Native',
    description: 'Continuous updates, no manual upgrade cycles. True SaaS delivery eliminates grueling maintenance constraints.',
    color: '#ff6d50',
  },
  {
    icon: Code,
    layer: 'Integration',
    name: 'Open APIs',
    description: 'Build a modern tech stack alongside existing legacy systems. No rip-and-replace required on day one.',
    color: '#bbbdbe',
  },
];

const principles = [
  {
    title: 'Compose, Don\'t Buy',
    description: 'The best MGAs and carriers don\'t buy a restrictive platform — they compose an agile one. We assemble best-in-class tools instead of forcing all-in-one platforms.',
  },
  {
    title: 'AI-Ready by Design',
    description: 'The platform was designed for an AI-driven world, enabling users to naturally adopt and embed AI tools over time without disrupting core operations.',
  },
  {
    title: 'Legacy Coexistence',
    description: 'Open APIs and UI tools let carriers build a modern tech stack right alongside existing legacy systems. No rip-and-replace on day one.',
  },
  {
    title: 'Structured for Agents',
    description: 'AI agents are only as good as the data they can read. We build core systems your underwriting and claims teams — and your Hermes agents — can actually use.',
  },
];

export default function ArchitecturePage() {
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
            <Link href="/services" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Services</Link>
            <Link href="/architecture" className="text-[14px] text-white font-[var(--font-display)]">Architecture</Link>
            <Link href="/outcomes" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Outcomes</Link>
            <Link href="/form" className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#101820] text-[14px] font-medium font-[var(--font-display)] hover:bg-[#9cadfc] transition-all duration-200">
              Book an Audit
            </Link>
          </nav>
        </header>

        {/* Hero */}
        <section className="max-w-[1320px] mx-auto px-6 pt-20 pb-24 text-center">
          <h1 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] md:text-[76px] lg:text-[80px] leading-[1.1] tracking-[-3.2px] mb-6 max-w-5xl mx-auto">
            <span className="block text-white">The AI-Native</span>
            <span className="block text-[#9cadfc]">Core Stack</span>
          </h1>
          <p className="max-w-2xl mx-auto text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] mb-10 font-[var(--font-body)]">
            Instead of legacy monoliths, we integrate open-source policy engines, AI reasoning
            engines, automation engines, and best-in-class UI modules into a flexible,
            API-first data model.
          </p>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Stack layers */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-16">
            Stack Composition
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stackLayers.map(({ icon: Icon, layer, name, description, color }) => (
              <div
                key={name}
                className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] hover:border-[#9cadfc]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-11 h-11 rounded-[16px] flex items-center justify-center"
                    style={{ backgroundColor: `${color}15`, border: `1px solid ${color}40` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <div className="text-[12px] text-[#9f9f9f] font-[var(--font-display)] tracking-[0.25px] uppercase">{layer}</div>
                    <div className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white">{name}</div>
                  </div>
                </div>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Design Principles */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-16">
            Design Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {principles.map(({ title, description }) => (
              <div
                key={title}
                className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300"
              >
                <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{title}</h3>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Data Model */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-6">
              Clean Data, Not a Graveyard
            </h2>
            <p className="text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] font-[var(--font-body)] mb-8">
              Most legacy systems rot into a dumping ground of tangled mid-term endorsements
              and dead fields. We build the opposite: a clean, structured data model where
              real relationships exist and every record means something.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Policyholder', 'Policy', 'Exposure', 'Peril'].map((item, i) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="px-5 py-3 rounded-full bg-[#e2e2ff] text-[#212189] text-[14px] font-medium font-[var(--font-display)]">
                    {item}
                  </div>
                  {i < 3 && (
                    <span className="text-[#4a4af4] text-[18px]">→</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-[14px] text-[#9f9f9f] font-[var(--font-body)] mt-6 leading-[1.43]">
              Unlike older systems that dictate how a product must be structured, this
              straightforward hierarchy allows insurers the freedom to design custom products
              for any geography or distribution channel.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="relative p-10 rounded-[24px] bg-[#0c0c14] border border-[#9cadfc]/20 shadow-[0_0_76px_rgba(156,173,252,0.15)] overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_transparent_80%)] opacity-20" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-3">
                See it in your stack
              </h2>
              <p className="text-[#9f9f9f] mb-8 max-w-lg mx-auto text-[18px] leading-[1.17] font-[var(--font-body)]">
                Book a core architecture audit. We&apos;ll map how this stack integrates
                with your current systems.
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
