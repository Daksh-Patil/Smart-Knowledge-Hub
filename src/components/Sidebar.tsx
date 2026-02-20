"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Sidebar({ onClose }: { onClose?: () => void }) {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const router = useRouter();
    return (
        <aside className="w-64 h-full md:h-screen border-r border-[var(--glass-border)] bg-[#050505] flex flex-col pt-6 pb-4 relative z-20 overflow-y-auto">

            {/* App Branding */}
            <div className="px-6 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-white"></div>
                    </div>
                    <span className="font-heading font-bold text-lg tracking-tight">Smart Knowledge Hub</span>
                </div>

                {/* Mobile Close Button */}
                {onClose && (
                    <button onClick={onClose} className="lg:hidden p-1.5 text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                )}
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 space-y-1.5 transition-all">
                <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                    Home
                </Link>

                <Link
                    href="/search"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    Search & Insights
                </Link>

                <div className="pt-6 pb-2 px-4">
                    <p className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest">Workspaces</p>
                </div>

                <Link
                    href="/workspaces"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                    Manage Teams
                </Link>

                <Link
                    href="/workspaces/knowledge"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    Knowledge Base
                </Link>

                <Link
                    href="/workspaces/forums"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                    Discussions
                </Link>

                <div className="pt-6 pb-2 px-4">
                    <p className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest">Action</p>
                </div>

                <Link
                    href="/workflows/approvals"
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.03)] transition-all group font-medium text-sm"
                >
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Approvals
                    </div>
                    <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">3</span>
                </Link>

            </nav>

            {/* User Profile */}
            <div className="px-4 mt-auto relative">
                {showProfileMenu && (
                    <div className="absolute bottom-full left-4 right-4 mb-2 bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl overflow-hidden shadow-2xl animate-fade-up z-50">
                        <div className="p-3 border-b border-[var(--glass-border)] flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center text-xs font-bold shadow-lg">
                                SH
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">Shashank</span>
                                <span className="text-[10px] text-[var(--accent-primary)] font-semibold uppercase tracking-wider">Super Admin</span>
                            </div>
                        </div>
                        <div className="p-2 space-y-1">
                            <button onClick={() => { setShowProfileMenu(false); router.push('/dashboard'); }} className="w-full text-left px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-white transition-colors flex items-center gap-2 font-medium">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                Settings
                            </button>
                            <button onClick={() => { setShowProfileMenu(false); router.push('/'); }} className="w-full text-left px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[rgba(239,68,68,0.1)] hover:text-red-400 transition-colors flex items-center gap-2 font-medium">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                Sign Out
                            </button>
                        </div>
                    </div>
                )}
                <div onClick={() => setShowProfileMenu(!showProfileMenu)} className={`p-3 bg-transparent border rounded-2xl flex items-center justify-between hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.02)] cursor-pointer transition-all group ${showProfileMenu ? 'border-[var(--accent-primary)] shadow-[0_0_15px_rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.05)]' : 'border-[var(--glass-border)]'}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center text-sm font-bold shadow-lg border border-[rgba(255,255,255,0.1)]">
                            SH
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Shashank</span>
                            <span className="text-xs text-[var(--text-tertiary)]">Admin</span>
                        </div>
                    </div>
                </div>
            </div>

        </aside>
    );
}
