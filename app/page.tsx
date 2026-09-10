import Link from 'next/link';
import { ArrowRight, Zap, Shield, Database, Clock, Layers, Bot, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scale Core Operations and Launch Products 3x Faster — Without Increasing Headcount',
  description:
    'We assemble and operate SOPs — policy administration, underwriting, and claims — and build the stack to automate them. Agile, agentic systems that reduce TCO and speed up time-to-market by 3x.',
};

const outcomes = [
  {
    stat: '3x',
    label: 'Faster to Market',
    description: 'Launch new insurance products in weeks instead of months or years.',
  },
  {
    stat: '50%',
    label: 'Cost Reduction',
    description: 'Dramatically lower implementation costs and total cost of ownership.',
  },
  {
    stat: '< 24h',
    label: 'Rapid Iteration',
    description: 'Configure product changes in one place. Deploy updates in minutes.',
  },
  {
    stat: '100%',
    label: 'Data Clarity',
    description: 'Real-time access to clean, structured data across the entire policy lifecycle.',
  },
];

const painPoints = [
  {
    icon: Clock,
    title: 'Slow Product Development',
    description: 'Legacy systems force you to sell outdated products while competitors ship in weeks.',
  },
  {
    icon: Shield,
    title: 'Punishing Upgrade Taxes',
    description: 'Vendors charge massive fees just to update software — risking lost data in months-long migrations.',
  },
  {
    icon: Layers,
    title: 'Rigid Structures',
    description: 'Your core technology forces you to configure products based on a vendor\'s restrictive design.',
  },
  {
    icon: Database,
    title: 'Chaotic Historical Records',
    description: 'Complex endorsements create an intractable data mess where no one knows what a policy covered on a past date.',
  },
];

const services = [
  {
    icon: Layers,
    title: 'Core System Migration',
    description: 'From legacy tools to modern, scalable infrastructure. We design and implement your full insurance revenue engine.',
  },
  {
    icon: Zap,
    title: 'Claims Adjudication',
    description: 'Fully automated FNOL intake, adjudication, and processing — from fraud scoring to payout orchestration.',
  },
  {
    icon: Bot,
    title: 'Policy Underwriting',
    description: 'End-to-end automated underwriting flows, from data extraction and enrichment to final binding decision.',
  },
  {
    icon: ArrowUpRight,
    title: 'Research & Development',
    description: 'We engineer the backend data models and rating logic needed to launch entirely new lines of business rapidly.',
  },
];

const steps = [
  { phase: '01', title: 'Discovery', description: 'Stakeholder workshops, user interviews, and goals alignment to understand your product lifecycle.' },
  { phase: '02', title: 'Audit & Mapping', description: 'Deep review of workflows, existing core structures, data models, and API integrations.' },
  { phase: '03', title: 'Roadmap', description: 'Design the target architecture, automation plan, and implementation priorities for your new LOB or system.' },
  { phase: '04', title: 'Build', description: 'Configure the core, implement automated workflows, and integrate your full stack.' },
  { phase: '05', title: 'Enablement', description: 'Train teams, deliver playbooks, and ensure real adoption across underwriting and operations.' },
  { phase: '06', title: 'Ongoing Partnership', description: 'Continuous improvement, strategic support, and long-term workflow evolution.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101820] text-white overflow-hidden">
      {/* ── Periwinkle glow halos — Affirm's depth signature ── */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_#296a7d_54.81%,_transparent_100%)] opacity-60 blur-[80px]" />
        <div className="absolute top-1/3 -right-20 w-[500px] h-[500px] rounded-full bg-[#9cadfc]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#9cadfc]/5 blur-[100px]" />
      </div>

      <div className="relative z-10">
        {/* ── Navigation ── */}
        <header className="flex items-center justify-between max-w-[1320px] mx-auto px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#4a4af4] flex items-center justify-center">
              <span className="text-white text-[14px] font-medium font-[var(--font-display)]">H</span>
            </div>
            <span className="text-[14px] font-medium text-white font-[var(--font-display)] tracking-[0.25px]">Hermes</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Services</Link>
            <Link href="/architecture" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Architecture</Link>
            <Link href="/outcomes" className="text-[14px] text-[#9f9f9f] hover:text-white transition-colors font-[var(--font-display)]">Outcomes</Link>
            <Link
              href="/form"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#101820] text-[14px] font-medium font-[var(--font-display)] hover:bg-[#9cadfc] transition-all duration-200"
            >
              Book an Audit
            </Link>
          </nav>
        </header>

        {/* ── Hero ── */}
        <section className="max-w-[1320px] mx-auto px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[12px] text-[#9f9f9f] backdrop-blur-md font-[var(--font-display)] tracking-[0.25px] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#2abc7a] animate-pulse" />
            Partnering with modern and AI-native platforms
          </div>

          <h1 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] md:text-[76px] lg:text-[80px] leading-[1.1] tracking-[-3.2px] mb-6 max-w-5xl mx-auto">
            <span className="block text-white">Scale Your Core</span>
            <span className="block text-white">
              Operations and{' '}
              <span className="text-[#9cadfc]">Launch Products Faster</span>
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] mb-10 font-[var(--font-body)]">
            We assemble and operate Standard Operating Procedures — policy administration,
            underwriting, and claims — and build the stack to automate them. Instead of
            multi-year legacy upgrades, we build agile, agentic systems that reduce Total
            Cost of Ownership and speed up time-to-market by 3x.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/form"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#101820] font-medium text-[15px] leading-[1.73] font-[var(--font-display)] shadow-none hover:bg-[#9cadfc] hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] transition-all duration-200"
            >
              Book a Core Architecture Audit
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/architecture"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/15 bg-transparent text-white font-medium text-[15px] leading-[1.73] font-[var(--font-display)] hover:bg-white/5 transition-all duration-200"
            >
              See the Architecture
            </Link>
          </div>

          <p className="mt-5 text-[14px] text-[#6d6e71] font-[var(--font-body)]">
            Working with forward-thinking insurance carriers, scaling MGAs, and insurtechs worldwide
          </p>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Outcomes ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-4">
            Proven Outcomes
          </h2>
          <p className="text-center text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)] mb-16 max-w-xl mx-auto">
            Socotra guarantees significant operational and financial results for insurers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map(({ stat, label, description }) => (
              <div
                key={label}
                className="group p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] hover:border-[#9cadfc]/30 transition-all duration-300"
              >
                <div className="font-[var(--font-display)] font-light text-[56px] leading-none tracking-[-3.2px] text-[#9cadfc] mb-3">{stat}</div>
                <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{label}</h3>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Philosophy ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24 text-center">
          <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-6 max-w-4xl mx-auto">
            The era of rigid, multi-million-dollar all-in-one platforms is{' '}
            <span className="text-[#9cadfc]">over</span>.
          </h2>
          <p className="max-w-2xl mx-auto text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] font-[var(--font-body)]">
            The best MGAs and carriers don&apos;t buy a restrictive platform — they compose
            an agile one. We assemble best-in-class tools instead of forcing all-in-one
            platforms, allowing you to bypass vendor lock-in.
          </p>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Pain Points ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-4">
            What We Solve
          </h2>
          <p className="text-center text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)] mb-16 max-w-xl mx-auto">
            Legacy policy administration systems are slow, expensive, and fragile. We fix that.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {painPoints.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] hover:border-[#9cadfc]/30 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-[16px] bg-[#4a4af4]/10 border border-[#4a4af4]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-[#9cadfc]" />
                </div>
                <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{title}</h3>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Data & Automation ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-6">
              Structured for underwriters.{' '}
              <span className="text-[#9cadfc]">Ready for agents.</span>
            </h2>
            <p className="text-[18px] sm:text-[20px] text-[#9f9f9f] leading-[1.55] font-[var(--font-body)]">
              AI agents are only as good as the data they can read. We build core systems
              your underwriting and claims teams can actually use.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300">
              <div className="w-11 h-11 rounded-[16px] bg-[#2abc7a]/10 border border-[#2abc7a]/30 flex items-center justify-center mb-4">
                <Database className="w-5 h-5 text-[#2abc7a]" />
              </div>
              <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">Clean Data, Not a Graveyard</h3>
              <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">
                A clean, structured data model — Policyholder, Policy, Exposure, Peril —
                where real relationships exist and every record means something.
              </p>
            </div>
            <div className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300">
              <div className="w-11 h-11 rounded-[16px] bg-[#4a4af4]/10 border border-[#4a4af4]/30 flex items-center justify-center mb-4">
                <Bot className="w-5 h-5 text-[#9cadfc]" />
              </div>
              <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">Context That Stays Live</h3>
              <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">
                Emails, phone calls, claims history, and data enrichment are always in sync.
                Human teams and Hermes agents always work from the same facts.
              </p>
            </div>
            <div className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300">
              <div className="w-11 h-11 rounded-[16px] bg-[#ffca61]/10 border border-[#ffca61]/30 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-[#ffca61]" />
              </div>
              <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">A Pipeline That Moves Itself</h3>
              <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">
                Risk enrichment, underwriting scoring, task routing, and policy issuance
                wired end-to-end — quotes turn into bound policies whether you&apos;re at your desk or not.
              </p>
            </div>
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Core Services ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-4">
            Core Services
          </h2>
          <p className="text-center text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)] mb-16 max-w-xl mx-auto">
            From legacy audit to full operational autonomy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_76px_rgba(156,173,252,0.25)] hover:border-[#9cadfc]/30 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-[16px] bg-[#4a4af4]/10 border border-[#4a4af4]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-[#9cadfc]" />
                </div>
                <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{title}</h3>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-transparent text-white font-medium text-[14px] leading-[1.73] font-[var(--font-display)] hover:bg-white/5 transition-all duration-200"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Implementation Process ── */}
        <section className="max-w-[1320px] mx-auto px-6 py-24">
          <h2 className="text-center font-[var(--font-display)] font-light text-[48px] sm:text-[56px] leading-[1.1] tracking-0 text-white mb-4">
            How We Build
          </h2>
          <p className="text-center text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)] mb-16 max-w-xl mx-auto">
            A structured process from legacy audit to full operational autonomy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map(({ phase, title, description }) => (
              <div
                key={phase}
                className="p-6 rounded-[24px] bg-[#0c0c14] border border-white/10 hover:shadow-[0_0_12px_rgba(156,173,252,0.25)] transition-all duration-300"
              >
                <div className="font-[var(--font-display)] font-light text-[56px] leading-none tracking-[-3.2px] text-[#4a4af4]/40 mb-3">{phase}</div>
                <h3 className="font-[var(--font-display)] font-normal text-[30px] leading-[1.1] tracking-[-0.6px] text-white mb-2">{title}</h3>
                <p className="text-[#9f9f9f] text-[14px] leading-[1.43] font-[var(--font-body)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4a4af4] to-transparent opacity-50" />
        </div>

        {/* ── Bottom CTA ── */}
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="relative p-10 rounded-[24px] bg-[#0c0c14] border border-[#9cadfc]/20 shadow-[0_0_76px_rgba(156,173,252,0.15)] overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_transparent_80%)] opacity-20" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-3">
                Ready to escape legacy?
              </h2>
              <p className="text-[#9f9f9f] mb-8 max-w-lg mx-auto text-[18px] leading-[1.17] font-[var(--font-body)]">
                Book a core architecture audit. We&apos;ll map your current stack, identify
                automation opportunities, and design a path to 3x faster product launches.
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

        {/* ── Footer ── */}
        <footer className="bg-[#101820] py-[60px] px-6">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-10 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#4a4af4] flex items-center justify-center">
                    <span className="text-white text-[14px] font-medium font-[var(--font-display)]">H</span>
                  </div>
                  <span className="text-[14px] font-medium text-white font-[var(--font-display)]">Hermes</span>
                </div>
                <p className="text-[14px] text-[#6d6e71] font-[var(--font-body)] leading-[1.43]">
                  Agentic core operations for modern insurers.
                </p>
              </div>
              <div>
                <h4 className="text-[14px] font-medium text-white font-[var(--font-display)] mb-4">Services</h4>
                <ul className="space-y-2">
                  <li><Link href="/services" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Core Migration</Link></li>
                  <li><Link href="/services" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Claims Adjudication</Link></li>
                  <li><Link href="/services" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Policy Underwriting</Link></li>
                  <li><Link href="/services" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">R&D</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-medium text-white font-[var(--font-display)] mb-4">Platform</h4>
                <ul className="space-y-2">
                  <li><Link href="/architecture" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Architecture</Link></li>
                  <li><Link href="/outcomes" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Outcomes</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-medium text-white font-[var(--font-display)] mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><Link href="/form" className="text-[14px] text-[#6d6e71] hover:text-white transition-colors font-[var(--font-body)]">Contact</Link></li>
                </ul>
              </div>
            </div>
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
