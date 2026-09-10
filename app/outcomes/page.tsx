import Link from 'next/link';
import { ArrowRight, Rocket, FileCheck, Shield, Database } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Outcome-Based Pricing — Charge by Outcome, Not by Seat | Hermes',
  description:
    'Four GTM campaigns with agentic pricing at 20–30% of traditional costs. Pay only when we deliver the outcome — not before.',
};

const campaigns = [
  {
    icon: Rocket,
    campaign: 'The Rapid Launch Campaign',
    model: 'Per LOB Launched',
    outcome: 'A fully functional Line of Business — complete with rating logic, document generation, and a quoting API — live in production.',
    traditional: '$150k–$300k implementation fees. 6 months.',
    ours: 'Flat milestone fee. Pay only when the first production quote is generated.',
    workflow: 'Hermes agents ingest rating manuals and underwriting guidelines, map schemas, write configuration code for the open-source core, and deploy endpoints autonomously.',
    highlight: '$45k',
    highlightLabel: 'per LOB launched',
  },
  {
    icon: FileCheck,
    campaign: 'The Zero-Touch Growth Campaign',
    model: 'Per Policy Bound',
    outcome: 'End-to-end processing of an insurance application, resulting in a fully scored, priced, and issued policy without human intervention.',
    traditional: '$30–$100 labor cost per policy plus SaaS transaction fees.',
    ours: 'Flat outcome fee per successfully bound policy. Zero cost for quotes that do not convert.',
    workflow: 'The agent intercepts digital applications, orchestrates external data enrichment, applies the underwriting SOP, triggers the pricing engine, and issues PDF policy documents.',
    highlight: '$15',
    highlightLabel: 'per bound policy',
  },
  {
    icon: Shield,
    campaign: 'The Autonomous Claims Campaign',
    model: 'Per Claim Adjudicated',
    outcome: 'An FNOL that is fully ingested, validated for fraud, checked against policy coverages, and either approved for payout or cleanly escalated with a summary.',
    traditional: 'Massive adjuster overhead on simple, high-frequency claims.',
    ours: '20% of average human handling cost per fully resolved claim.',
    workflow: 'The agent reads the FNOL email/form, extracts data, cross-references live policy context, scores against fraud parameters, and orchestrates the payout API.',
    highlight: '80%',
    highlightLabel: 'cost reduction',
  },
  {
    icon: Database,
    campaign: 'The Legacy Escape Campaign',
    model: 'Per 1,000 Policies Migrated',
    outcome: 'Clean, structured, and validated historical policy data successfully mapped from a legacy system into a modern, agent-ready data model.',
    traditional: 'Hundreds of thousands in hourly consulting fees from system integrators.',
    ours: 'Fixed fee per 1,000 cleanly migrated, error-free policy records.',
    workflow: 'Agents scrape and read unstructured legacy databases, resolve conflicting mid-term endorsements, format data into clean JSON schemas, and load into the new core.',
    highlight: 'Fixed',
    highlightLabel: 'per 1k policies',
  },
];

export default function OutcomesPage() {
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
            <Link href="/architecture" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Architecture</Link>
            <Link href="/outcomes" className="text-[14px] text-white font-[var(--font-display)]">Outcomes</Link>
            <Link href="/form" className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#101820] text-[14px] font-medium font-[var(--font-display)] hover:bg-[#9cadfc] transition-all duration-200">
              Book an Audit
            </Link>
          </nav>
        </header>

        {/* Hero */}
        <section className="max-w-[1320px] mx-auto px-6 pt-20 pb-24 text-center">
          <h1 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] md:text-[76px] lg:text-[80px] leading-[1.1] tracking-[-3.2px] mb-6 max-w-5xl mx-auto">
            <span className="block text-white">Charge by Outcome,</span>
            <span className="block text-[#9cadfc]">Not by Seat</span>
          </h1>
          <p className="max-w-2xl mx-auto text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] mb-10 font-[var(--font-body)]">
            Four GTM campaigns, each directly contrasting traditional SaaS/agency costs
            with our 20–30% agentic pricing model. You pay only when we deliver the outcome.
          </p>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* Campaigns */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <div className="space-y-12">
            {campaigns.map(({ icon: Icon, campaign, model, outcome, traditional, ours, workflow, highlight, highlightLabel }, i) => (
              <div
                key={campaign}
                className="rounded-[24px] bg-[#0c0c14] border border-white/10 overflow-hidden hover:shadow-[0_0_76px_rgba(156,173,252,0.15)] transition-all duration-300"
              >
                {/* Header */}
                <div className="p-8 pb-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-[16px] bg-[#4a4af4]/10 border border-[#4a4af4]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#9cadfc]" />
                      </div>
                      <div>
                        <div className="text-[12px] text-[#9f9f9f] font-[var(--font-display)] tracking-[0.25px] uppercase">{model}</div>
                        <h2 className="font-[var(--font-display)] font-light text-[30px] sm:text-[48px] leading-[1.1] tracking-[-0.6px] text-white">{campaign}</h2>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-[var(--font-display)] font-light text-[56px] leading-none tracking-[-3.2px] text-[#9cadfc]">{highlight}</div>
                    <div className="text-[12px] text-[#9f9f9f] font-[var(--font-display)] tracking-[0.25px]">{highlightLabel}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-[var(--font-display)] font-medium text-[15px] leading-[1.73] text-[#ff6d50] mb-2 uppercase tracking-[0.5px]">The Defined Outcome</h3>
                    <p className="text-[14px] text-[#bbbdbe] font-[var(--font-body)] leading-[1.43]">{outcome}</p>
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] font-medium text-[15px] leading-[1.73] text-[#ffca61] mb-2 uppercase tracking-[0.5px]">Traditional Cost</h3>
                    <p className="text-[14px] text-[#bbbdbe] font-[var(--font-body)] leading-[1.43]">{traditional}</p>
                    <h3 className="font-[var(--font-display)] font-medium text-[15px] leading-[1.73] text-[#2abc7a] mb-2 mt-4 uppercase tracking-[0.5px]">Our Model</h3>
                    <p className="text-[14px] text-[#bbbdbe] font-[var(--font-body)] leading-[1.43]">{ours}</p>
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] font-medium text-[15px] leading-[1.73] text-[#9cadfc] mb-2 uppercase tracking-[0.5px]">Hermes Workflow</h3>
                    <p className="text-[14px] text-[#bbbdbe] font-[var(--font-body)] leading-[1.43]">{workflow}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* CTA */}
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="relative p-10 rounded-[24px] bg-[#0c0c14] border border-[#9cadfc]/20 shadow-[0_0_76px_rgba(156,173,252,0.15)] overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_transparent_80%)] opacity-20" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-3">
                Ready to flip the model?
              </h2>
              <p className="text-[#9f9f9f] mb-8 max-w-lg mx-auto text-[18px] leading-[1.17] font-[var(--font-body)]">
                Book a core architecture audit. We&apos;ll identify which outcome model
                fits your business and design the agentic workflow to deliver it.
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
