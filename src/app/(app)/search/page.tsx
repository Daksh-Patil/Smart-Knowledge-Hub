"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdvancedSearch() {
    const router = useRouter();
    const [searching, setSearching] = useState(false);
    const [workspaceFilter, setWorkspaceFilter] = useState("All");
    const [tagsFilter, setTagsFilter] = useState(false);
    const [dateFilter, setDateFilter] = useState("Past Month");

    const handleSearch = () => {
        setSearching(true);
        setTimeout(() => setSearching(false), 500);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">

            {/* Search Header / Hero */}
            <div className="glass-panel p-10 md:p-16 rounded-3xl border border-[var(--glass-border)] text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent_50%)] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none"></div>

                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Discovery & Insights</h1>
                <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-2xl mx-auto">
                    Search across all workspaces, pinpoint knowledge entries by tags, and leverage AI to summarize complex discussions instantaneously.
                </p>

                <div className="max-w-3xl mx-auto relative group">
                    <input
                        type="text"
                        placeholder="Search keywords, authors, or tags..."
                        className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--glass-border)] rounded-2xl pl-14 pr-6 py-5 text-xl outline-none transition-all focus:border-[var(--accent-primary)] focus:shadow-[0_0_30px_rgba(99,102,241,0.15)] placeholder-[var(--text-tertiary)]"
                        defaultValue="OAuth2 integration errors"
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <svg className="w-6 h-6 text-[var(--accent-primary)] absolute left-5 top-5 group-focus-within:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>

                    <button onClick={handleSearch} className="absolute right-3 top-3 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-6 py-2.5 rounded-xl font-bold text-white shadow-lg hover:shadow-indigo-500/30 transition-shadow">
                        {searching ? "Searching..." : "Search"}
                    </button>
                </div>

                {/* Global Filters */}
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                    <button onClick={() => setWorkspaceFilter(workspaceFilter === "All" ? "Engineering" : "All")} className="glass-panel border border-[var(--glass-border)] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[var(--bg-tertiary)] transition-colors flex items-center gap-2">
                        Workspace: <span className="text-[var(--accent-primary)]">{workspaceFilter}</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <button onClick={() => setTagsFilter(!tagsFilter)} className={`glass-panel border px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${tagsFilter ? 'border-[var(--accent-primary)] bg-[rgba(99,102,241,0.1)] text-[var(--accent-primary)]' : 'border-[var(--glass-border)] hover:bg-[var(--bg-tertiary)]'}`}>
                        <svg className={`w-4 h-4 ${tagsFilter ? 'text-[var(--accent-primary)]' : 'text-[var(--text-tertiary)]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                        Tags
                    </button>
                    <button onClick={() => setDateFilter(dateFilter === "Past Month" ? "Any Time" : "Past Month")} className="glass-panel border border-[var(--glass-border)] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[var(--bg-tertiary)] transition-colors flex items-center gap-2">
                        <svg className="w-4 h-4 text-[var(--text-tertiary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        Date: <span className="text-[var(--text-primary)]">{dateFilter}</span>
                    </button>
                </div>
            </div>

            {/* AI Continuity Insights Block */}
            <div className={`bg-gradient-to-r from-[rgba(99,102,241,0.1)] to-[rgba(139,92,246,0.1)] border border-[rgba(99,102,241,0.2)] rounded-2xl p-6 relative overflow-hidden transition-opacity ${searching ? 'opacity-50' : 'opacity-100'}`}>
                <div className="flex items-center gap-3 mb-4 relative z-10">
                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg text-white shadow-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    </div>
                    <h3 className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">AI Knowledge Insight</h3>
                </div>
                <div className="relative z-10 text-[15px] leading-relaxed text-[var(--text-primary)]">
                    <p className="mb-2">Based on your query <span className="font-semibold px-1 rounded bg-[var(--bg-primary)]">"OAuth2 integration errors"</span>, here is a synthesized summary across the platform:</p>
                    <p className="text-[var(--text-secondary)] pl-4 border-l-2 border-indigo-500/50">
                        The Engineering team encountered OAuth2 token refresh failures starting last Tuesday during the v2 API rollout. The root cause was identified in <span className="text-indigo-400 hover:underline cursor-pointer italic">Discussions: #api-design</span> as a missing <code className="text-xs bg-[var(--bg-primary)] px-1 py-0.5 rounded text-[var(--accent-warning)]">offline_access</code> scope. Shashank has drafted a fix in <span className="text-purple-400 hover:underline cursor-pointer font-medium">Knowledge Base: Auth Middleware v2.1</span> which is currently pending approval.
                    </p>
                </div>
            </div>

            {/* Search Results */}
            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-4 px-2">12 Results Found</h3>
                <div className="grid grid-cols-1 gap-4">

                    {/* Result Item 1 */}
                    <div onClick={() => router.push('/workflows/approvals')} className="glass-panel p-5 rounded-xl border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer group hover:shadow-lg">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-[rgba(99,102,241,0.1)] text-[var(--accent-primary)] rounded">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                </div>
                                <h4 className="font-bold text-[15px] group-hover:text-[var(--accent-primary)] transition-colors">Auth Middleware v2.1 Update</h4>
                            </div>
                            <span className="text-xs text-[var(--text-tertiary)]">Knowledge Base • In Review</span>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] mb-3">
                            Changelog adding the <span className="bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] px-1 rounded font-mono">offline_access</span> string to the <span className="bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] px-1 rounded font-mono">OAuth2</span> scopes array to fix token renewal.
                        </p>
                        <div className="flex items-center gap-4 text-xs">
                            <div className="flex items-center gap-1.5 text-[var(--text-tertiary)]">
                                <div className="w-4 h-4 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center font-bold text-[7px] border border-[var(--glass-border)]">SH</div>
                                Shashank
                            </div>
                            <span className="text-[var(--glass-border)]">•</span>
                            <span className="text-[var(--text-tertiary)]">1 hour ago</span>
                        </div>
                    </div>

                    {/* Result Item 2 */}
                    <div onClick={() => router.push('/workspaces/forums')} className="glass-panel p-5 rounded-xl border border-[var(--glass-border)] hover:border-[var(--accent-warning)] transition-colors cursor-pointer group hover:shadow-lg">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] rounded">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                                </div>
                                <h4 className="font-bold text-[15px] group-hover:text-[var(--accent-warning)] transition-colors">Message in #api-design</h4>
                            </div>
                            <span className="text-xs text-[var(--text-tertiary)]">Discussions • Engineering</span>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] mb-3 italic">
                            "Hey team, I think I found the issue with the <span className="bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] px-1 rounded font-mono">OAuth2 integration errors</span>. We are dropping the refresh token because we didn't specify the offline_access scope during authorization."
                        </p>
                        <div className="flex items-center gap-4 text-xs">
                            <div className="flex items-center gap-1.5 text-[var(--text-tertiary)]">
                                <div className="w-4 h-4 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center font-bold text-[7px] border border-[var(--glass-border)]">AA</div>
                                Aashima
                            </div>
                            <span className="text-[var(--glass-border)]">•</span>
                            <span className="text-[var(--text-tertiary)]">Tuesday at 4:12 PM</span>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
