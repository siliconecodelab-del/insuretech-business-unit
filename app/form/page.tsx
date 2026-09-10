import { LeadForm } from '@/components/lead-form';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Claim Your Free Gift | Lead Agent',
  description: 'Fill out the form below to claim your free resource or low-ticket offer.',
};

export default function FormPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
      {/* Back nav */}
      <div className="px-6 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-white transition-colors duration-200 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          Back to home
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-2xl mx-auto px-6 pt-12 pb-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Limited spots available
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Claim Your Free Gift
        </h1>
        <p className="text-slate-400 text-lg">
          Fill out the form below and we&apos;ll send your resource straight to your inbox.
        </p>
      </div>

      {/* Form card */}
      <div className="max-w-2xl mx-auto px-4 pb-20">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-2">
          <div className="bg-slate-900/60 rounded-2xl">
            <LeadForm />
          </div>
        </div>
      </div>
    </main>
  );
}
