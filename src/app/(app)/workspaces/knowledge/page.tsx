"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function KnowledgeBase() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTag, setActiveTag] = useState("All Docs");

    const data = [
        {
            id: 1,
            title: "Microservices Architecture Guidelines",
            desc: "Defines the bounded contexts and API specs.",
            initials: "SH",
            author: "Shashank",
            tags: [{ name: "Architecture", color: "indigo" }],
            version: "v3.2",
            time: "2 hours ago",
            outdated: false
        },
        {
            id: 2,
            title: "Q1 Engineering Onboarding",
            desc: "Step-by-step generic environment setup.",
            initials: "AA",
            author: "Aashima",
            tags: [{ name: "Onboarding", color: "purple" }, { name: "Best Practices", color: "emerald" }],
            version: "v1.0",
            time: "Yesterday",
            outdated: false
        },
        {
            id: 3,
            title: "Legacy Authentication Flow",
            desc: "Deprecated in favor of OAuth2.0 standard.",
            initials: "SH",
            author: "Shashank",
            tags: [{ name: "Archived", color: "amber" }],
            version: "v2.1",
            time: "Oct 12, 2025",
            outdated: true
        },
        {
            id: 4,
            title: "Frontend Testing Strategy",
            desc: "Setup instructions for Jest and Cypress integration.",
            initials: "NI",
            author: "Nishant",
            tags: [{ name: "Best Practices", color: "emerald" }],
            version: "v1.5",
            time: "3 days ago",
            outdated: false
        },
        {
            id: 5,
            title: "Database Migration Guide",
            desc: "Processes for zero-downtime database schema updates.",
            initials: "DP",
            author: "Daksh Patil",
            tags: [{ name: "Architecture", color: "indigo" }],
            version: "v2.0",
            time: "Last week",
            outdated: false
        }
    ];

    const filteredData = data.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || doc.author.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTag = activeTag === "All Docs" || doc.tags.some(t => t.name === activeTag) || (activeTag === "Outdated/Archive" && doc.outdated);
        return matchesSearch && matchesTag;
    });

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <header className="flex items-end justify-between border-b border-[var(--glass-border)] pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Knowledge Base</h1>
                    <p className="text-[var(--text-secondary)]">Create, organize, and version control your team's documents.</p>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search knowledge..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-2.5 text-sm focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.2)] outline-none transition-all w-64"
                        />
                        <svg className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    <button onClick={() => router.push('/workspaces/knowledge/new')} className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        New Article
                    </button>
                </div>
            </header>

            {/* Tag Categorization Header */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar">
                <button onClick={() => setActiveTag("All Docs")} className={`px-4 py-1.5 rounded-full font-semibold text-sm whitespace-nowrap transition-colors ${activeTag === 'All Docs' ? 'bg-white text-black' : 'glass-panel hover:bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)]'}`}>All Docs</button>
                <button onClick={() => setActiveTag("Architecture")} className={`px-4 py-1.5 rounded-full glass-panel hover:bg-[rgba(255,255,255,0.05)] transition-colors text-sm font-medium flex items-center gap-2 whitespace-nowrap border border-[var(--glass-border)] ${activeTag === 'Architecture' ? 'bg-[rgba(99,102,241,0.2)] border-indigo-500' : ''}`}>
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Architecture
                </button>
                <button onClick={() => setActiveTag("Best Practices")} className={`px-4 py-1.5 rounded-full glass-panel hover:bg-[rgba(255,255,255,0.05)] transition-colors text-sm font-medium flex items-center gap-2 whitespace-nowrap border border-[var(--glass-border)] ${activeTag === 'Best Practices' ? 'bg-[rgba(16,185,129,0.2)] border-emerald-500' : ''}`}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Best Practices
                </button>
                <button onClick={() => setActiveTag("Onboarding")} className={`px-4 py-1.5 rounded-full glass-panel hover:bg-[rgba(255,255,255,0.05)] transition-colors text-sm font-medium flex items-center gap-2 whitespace-nowrap border border-[var(--glass-border)] ${activeTag === 'Onboarding' ? 'bg-[rgba(168,85,247,0.2)] border-purple-500' : ''}`}>
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span> Onboarding
                </button>
                <button onClick={() => setActiveTag("Outdated/Archive")} className={`px-4 py-1.5 rounded-full glass-panel hover:bg-[rgba(255,255,255,0.05)] transition-colors text-sm font-medium flex items-center gap-2 whitespace-nowrap border border-[var(--glass-border)] ${activeTag === 'Outdated/Archive' ? 'bg-[rgba(245,158,11,0.2)] border-amber-500' : ''}`}>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> Outdated/Archive
                </button>
            </div>

            {/* Document List View */}
            <div className="glass-panel overflow-hidden border border-[var(--glass-border)]">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[rgba(255,255,255,0.02)] border-b border-[var(--glass-border)]">
                            <th className="px-6 py-4 font-semibold text-sm text-[var(--text-secondary)]">Document Title</th>
                            <th className="px-6 py-4 font-semibold text-sm text-[var(--text-secondary)]">Author</th>
                            <th className="px-6 py-4 font-semibold text-sm text-[var(--text-secondary)]">Tags</th>
                            <th className="px-6 py-4 font-semibold text-sm text-[var(--text-secondary)]">Version</th>
                            <th className="px-6 py-4 font-semibold text-sm text-[var(--text-secondary)] text-right">Last Updated</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--glass-border)]">
                        {filteredData.map((doc) => (
                            <tr onClick={() => router.push('/workflows/approvals')} key={doc.id} className={`hover:bg-[rgba(255,255,255,0.02)] transition-colors group cursor-pointer ${doc.outdated ? 'opacity-70' : ''}`}>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 bg-[rgba(255,255,255,0.05)] rounded text-white`}>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={doc.outdated ? "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" : "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"} /></svg>
                                        </div>
                                        <div>
                                            <h3 className={`font-semibold text-white group-hover:text-blue-400 transition-colors ${doc.outdated ? 'line-through decoration-[var(--text-tertiary)]' : ''}`}>{doc.title}</h3>
                                            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{doc.desc}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-[8px] font-bold text-[var(--text-secondary)]">{doc.initials}</div>
                                        <span className="text-sm font-medium text-white">{doc.author}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex gap-2 text-xs">
                                        {doc.tags.map(tag => (
                                            <span key={tag.name} className={`px-2 py-1 bg-${tag.color}-500/10 text-${tag.color}-400 font-semibold rounded pointer-events-none border border-${tag.color}-500/20`}>{tag.name}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-1.5 text-sm font-medium text-[var(--text-tertiary)] hover:text-white transition-colors">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                                        {doc.version}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-right text-sm text-[var(--text-secondary)]">
                                    {doc.time}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
