import type { Metadata } from 'next'
import InternshipsTimeline from '@/components/InternshipsTimeline'

export const metadata: Metadata = {
  title: 'Operational History & Industrial Internships | Deepak R.',
  description: 'Chronological timeline of industrial internships and robotics engineering experience by Deepak R.',
}

export default function InternshipsPage() {
  return (
    <main className="min-h-[100dvh] w-full max-w-[100vw] overflow-x-hidden pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-cyan-400">
      <div className="text-center mb-12">
        <span className="text-xs font-mono tracking-widest text-blue-700 dark:text-cyan-400 font-bold px-3 py-1 rounded-full border border-blue-200 bg-blue-50 dark:bg-cyan-950/40 dark:border-cyan-500/30 mb-2 inline-block">
          CHRONOLOGICAL LOGS
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-orbitron text-slate-900 dark:text-white mb-2">
          OPERATIONAL <span className="text-blue-700 dark:text-cyan-400">TIMELINE</span>
        </h1>
        <p className="text-xs md:text-sm font-space text-slate-600 dark:text-cyan-300 tracking-widest uppercase font-semibold">
          AI & Robotics Internships, Industrial Engineering Roles & Key Milestones
        </p>
        <div className="h-1 w-24 bg-blue-600 dark:bg-cyan-400 mx-auto mt-3 rounded-full dark:shadow-[0_0_10px_#00f0ff]" />
      </div>

      <InternshipsTimeline />
    </main>
  )
}
