"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-[var(--bg-primary)] relative">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar container */}
            <div className={`fixed inset-y-0 left-0 z-50 transform lg:transform-none lg:static transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <Sidebar onClose={() => setIsSidebarOpen(false)} />
            </div>

            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Mobile Header */}
                <div className="lg:hidden h-16 border-b border-[var(--glass-border)] bg-[#050505] flex items-center justify-between px-4 z-30 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                        </div>
                        <span className="font-heading font-bold text-lg tracking-tight">Smart Knowledge Hub</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-white hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </div>

                <main className="flex-1 overflow-y-auto relative p-4 sm:p-6 md:p-8 lg:p-12">
                    {/* Cinematic atmospheric glow for the App view */}
                    <div className="absolute top-[-20%] right-[-10%] w-[150%] md:w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none mix-blend-screen opacity-50 md:opacity-100" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[150%] md:w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] md:blur-[120px] pointer-events-none mix-blend-screen opacity-50 md:opacity-100" />

                    <div className="relative z-10 w-full max-w-[1400px] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
