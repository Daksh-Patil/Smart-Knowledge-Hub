import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative bg-black overflow-hidden selection:bg-blue-500/30">

      {/* Cinematic Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-600/20 rounded-[100%] blur-[120px] pointer-events-none opacity-50 mix-blend-screen" />
      <div className="absolute top-0 right-[-10%] w-[600px] h-[500px] bg-violet-600/10 rounded-[100%] blur-[100px] pointer-events-none opacity-40 mix-blend-screen" />

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none" />

      <nav className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50">
        <div className="font-heading font-bold text-xl tracking-tight flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
          Smart Knowledge Hub
        </div>
        <Link href="/dashboard" className="text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors">
          Sign In
        </Link>
      </nav>

      <main className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">

        {/* Status Pill */}
        <div className="opacity-0 animate-fade-up flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--glass-border)] bg-[rgba(255,255,255,0.03)] backdrop-blur-md mb-8 hover:bg-[rgba(255,255,255,0.05)] transition-colors cursor-pointer">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-xs font-medium text-[var(--text-secondary)]">Introducing the Next-Gen Knowledge Platform</span>
        </div>

        {/* Hero Typography */}
        <h1 className="opacity-0 animate-fade-up delay-100 text-6xl md:text-8xl font-bold tracking-tighter mb-6">
          Unify your team's <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
            collective brain.
          </span>
        </h1>

        <p className="opacity-0 animate-fade-up delay-200 text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Smart Knowledge Hub transforms chaotic chats and scattered docs into a deeply structured, AI-powered continuity engine. Built for high-velocity teams.
        </p>

        {/* Action Buttons */}
        <div className="opacity-0 animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Enter Workspace</span>
            <svg className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>

          <Link
            href="/workspaces"
            className="px-8 py-4 rounded-full border border-[var(--glass-border)] text-white font-medium hover:bg-[rgba(255,255,255,0.05)] transition-colors"
          >
            Book a Demo
          </Link>
        </div>

        {/* Interactive Dashboard Preview graphic */}
        <div className="opacity-0 animate-fade-up delay-300 mt-20 relative w-full aspect-video max-w-4xl mx-auto rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-panel)] backdrop-blur-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          {/* Mac Bar */}
          <div className="h-10 border-b border-[var(--glass-border)] flex items-center px-4 gap-2 bg-[rgba(255,255,255,0.02)]">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          </div>
          {/* Mock UI inside */}
          <div className="p-8 flex gap-6 h-full opacity-60">
            <div className="w-48 h-full bg-[rgba(255,255,255,0.02)] rounded-lg border border-[var(--glass-border)]"></div>
            <div className="flex-1 flex flex-col gap-6">
              <div className="h-12 w-full bg-[rgba(255,255,255,0.02)] rounded-lg border border-[var(--glass-border)]"></div>
              <div className="flex-1 w-full bg-[rgba(255,255,255,0.02)] rounded-lg border border-[var(--glass-border)]"></div>
            </div>
          </div>
          {/* Glow overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>

      </main>
    </div>
  );
}
