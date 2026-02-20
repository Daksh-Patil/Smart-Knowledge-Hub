"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();
    const [approvals, setApprovals] = useState([
        { id: 1, title: 'Microservices Architecture Guidelines', author: 'Shashank' },
        { id: 2, title: 'Frontend Component Library Specs', author: 'Nishant' }
    ]);

    const handleApprove = (id: number) => {
        setApprovals(approvals.filter(a => a.id !== id));
    };
    return (
        <div className="space-y-10 animate-fade-up relative">
            <header className="flex flex-col md:flex-row md:items-end justify-between border-b border-[var(--glass-border)] pb-8 gap-6">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight mb-3">Team Dashboard</h1>
                    <p className="text-[var(--text-secondary)] text-lg">Overview of workspace activity, knowledge updates, and approvals.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.push('/workspaces/knowledge/new')}
                        className="glass-panel px-6 py-3 font-semibold hover:bg-[var(--glass-border-hover)] transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        New Entry
                    </button>
                </div>
            </header>

            {/* Stats Grid - High End Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div onClick={() => router.push('/workspaces/knowledge')} className="glass-panel p-8 relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                    <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="p-3.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                        </div>
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full shadow-sm">+12 this week</span>
                    </div>
                    <h3 className="text-4xl font-bold mb-2 tracking-tight relative z-10 group-hover:text-blue-400 transition-colors">1,402</h3>
                    <p className="text-sm text-[var(--text-tertiary)] font-bold uppercase tracking-widest relative z-10">Knowledge Base Total</p>
                </div>

                <div onClick={() => router.push('/workspaces/forums')} className="glass-panel p-8 relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                    <div className="absolute inset-0 bg-violet-500/5 group-hover:bg-violet-500/10 transition-colors pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="p-3.5 bg-violet-500/10 rounded-xl text-violet-400 border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                        </div>
                        <span className="text-xs font-bold text-[var(--text-secondary)] bg-[var(--bg-tertiary)] border border-[var(--glass-border)] px-2.5 py-1 rounded-full shadow-sm">Active Now</span>
                    </div>
                    <h3 className="text-4xl font-bold mb-2 tracking-tight relative z-10 group-hover:text-violet-400 transition-colors">84</h3>
                    <p className="text-sm text-[var(--text-tertiary)] font-bold uppercase tracking-widest relative z-10">Ongoing Discussions</p>
                </div>

                <div onClick={() => router.push('/workflows/approvals')} className="glass-panel p-8 relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                    <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="p-3.5 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <span className="text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full shadow-sm">Requires Action</span>
                    </div>
                    <h3 className="text-4xl font-bold mb-2 tracking-tight relative z-10 group-hover:text-amber-400 transition-colors">{approvals.length}</h3>
                    <p className="text-sm text-[var(--text-tertiary)] font-bold uppercase tracking-widest relative z-10">Pending Approvals</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

                {/* Recent Activity */}
                <div className="col-span-2 glass-panel p-8">
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                        <div className="w-2 h-6 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                        Recent Activity
                    </h3>

                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[var(--glass-border)] before:to-transparent">

                        {/* Activity Item */}
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                SH
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-5 border border-[var(--glass-border)] hover:border-[var(--glass-border-hover)] transition-colors">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-[var(--text-primary)]">Shashank</span>
                                    <span className="text-xs text-[var(--text-tertiary)] font-medium">2 hours ago</span>
                                </div>
                                <p className="text-[15px] text-[var(--text-secondary)]">Published a new wiki article <span onClick={() => router.push('/workspaces/knowledge')} className="text-blue-400 hover:text-blue-300 cursor-pointer font-medium transition-colors">"Q1 Engineering Goals"</span></p>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 shadow-[0_0_20px_rgba(139,92,246,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                AA
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-5 border border-[var(--glass-border)] hover:border-[var(--glass-border-hover)] transition-colors">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-[var(--text-primary)]">Aashima</span>
                                    <span className="text-xs text-[var(--text-tertiary)] font-medium">4 hours ago</span>
                                </div>
                                <p className="text-[15px] text-[var(--text-secondary)] mb-3">Commented on <span onClick={() => router.push('/workspaces/forums')} className="text-violet-400 hover:text-violet-300 cursor-pointer font-medium transition-colors">"API Rate Limiting Incident"</span></p>
                                <div className="p-3 bg-[rgba(255,255,255,0.02)] border-l-2 border-[var(--glass-border)] text-[14px] text-[var(--text-tertiary)] italic">
                                    "We should consider implementing Redis for the rate limiting cache next sprint."
                                </div>
                            </div>
                        </div>

                        {/* New Activity Item */}
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                DP
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-5 border border-[var(--glass-border)] hover:border-[var(--glass-border-hover)] transition-colors">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-[var(--text-primary)]">Daksh Patil</span>
                                    <span className="text-xs text-[var(--text-tertiary)] font-medium">5 hours ago</span>
                                </div>
                                <p className="text-[15px] text-[var(--text-secondary)] mb-3">Approved knowledge entry <span onClick={() => router.push('/workspaces/knowledge')} className="text-emerald-400 hover:text-emerald-300 cursor-pointer font-medium transition-colors">"Redux Store Best Practices"</span></p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Action Required Widget */}
                <div className="glass-panel p-8 bg-[rgba(15,15,18,0.8)] border border-[var(--glass-border)] relative overflow-hidden">
                    <div className="absolute top-0 right-[-20%] w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>

                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3 relative z-10">
                        <div className="w-2 h-6 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]"></div>
                        Needs Review
                    </h3>

                    <div className="space-y-4 relative z-10">
                        {approvals.map((approval) => (
                            <div key={approval.id} className="p-5 bg-[rgba(255,255,255,0.02)] border border-[var(--glass-border)] rounded-2xl hover:border-amber-500/50 transition-all cursor-pointer group hover:bg-[rgba(245,158,11,0.02)]">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-tertiary)]">Knowledge Entry</span>
                                    <span className="text-xs font-medium text-[var(--text-tertiary)] group-hover:text-amber-400/70 transition-colors">Today</span>
                                </div>
                                <h4 className="font-bold text-lg mb-2 group-hover:text-amber-400 transition-colors">{approval.title}</h4>
                                <p className="text-sm text-[var(--text-secondary)] mb-5">Submitted by <span className="text-white font-medium">{approval.author}</span>.</p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleApprove(approval.id)}
                                        className="flex-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-2 rounded-xl text-sm font-bold hover:bg-emerald-500 hover:text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all"
                                    >
                                        Approve
                                    </button>
                                    <button
                                        onClick={() => router.push('/workflows/approvals')}
                                        className="flex-1 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white py-2 rounded-xl text-sm font-bold hover:bg-[rgba(255,255,255,0.1)] transition-all"
                                    >
                                        Review
                                    </button>
                                </div>
                            </div>
                        ))}
                        {approvals.length === 0 && (
                            <div className="p-5 text-center text-[var(--text-secondary)]">
                                No pending approvals.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
