import { LeadForm } from '@/components/lead-form';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Book a Core Architecture Audit | Hermes',
  description: 'Book a core architecture audit. We map your current stack, identify automation opportunities, and design a path to 3x faster product launches.',
};

export default function FormPage() {
  return (
    <main className="min-h-screen bg-[#101820]">
      {/* ── Periwinkle glow halo ── */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(44.05%_43.36%_at_52.67%_56.72%,_#9cadfc_0%,_#296a7d_54.81%,_transparent_100%)] opacity-40 blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <header className="flex items-center justify-between max-w-[1320px] mx-auto px-6 py-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] text-[#9f9f9f] hover:text-white transition-colors duration-200 group font-[var(--font-display)]"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to home
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#4a4af4] flex items-center justify-center">
              <span className="text-white text-[14px] font-medium font-[var(--font-display)]">H</span>
            </div>
            <span className="text-[14px] font-medium text-white font-[var(--font-display)] tracking-[0.25px]">Hermes</span>
          </div>
        </header>

        {/* Header */}
        <div className="max-w-2xl mx-auto px-6 pt-12 pb-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e2e2ff] text-[#212189] text-[12px] tracking-[0.25px] font-[var(--font-display)] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2abc7a] animate-pulse" />
            Limited availability this quarter
          </div>
          <h1 className="font-[var(--font-display)] font-light text-[48px] sm:text-[50px] leading-[1.17] tracking-0 text-white mb-3">
            Book a Core Architecture Audit
          </h1>
          <p className="text-[#9f9f9f] text-[18px] leading-[1.17] font-[var(--font-body)]">
            Tell us about your current stack. We&apos;ll map it, identify automation
            opportunities, and design a path to 3x faster product launches.
          </p>
        </div>

        {/* Form card */}
        <div className="max-w-2xl mx-auto px-4 pb-20">
          <div className="rounded-[24px] bg-[#0c0c14] border border-white/10 shadow-[0_0_76px_rgba(156,173,252,0.15)] overflow-hidden">
            <div className="p-8">
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
