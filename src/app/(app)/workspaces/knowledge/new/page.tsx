"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DocumentEditor() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);

    const handleSubmit = () => {
        if (!title.trim() || !content.trim()) {
            alert('Please enter a title and content before submitting.');
            return;
        }
        router.push("/workflows/approvals");
    };

    const handleAddTag = () => {
        const tag = prompt("Enter a new tag:");
        if (tag && !tags.includes(tag)) {
            setTags([...tags, tag]);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12 pt-4">
            {/* Top Navigation */}
            <div className="flex items-center justify-between">
                <Link href="/workspaces/knowledge" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-2 text-sm font-medium">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back to Knowledge Base
                </Link>
                <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--text-tertiary)] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--text-tertiary)] animate-pulse"></span>
                        Draft saved automatically
                    </span>
                    <button onClick={() => router.back()} className="px-4 py-2 rounded-lg font-medium text-sm text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors">Discard</button>
                    <button onClick={handleSubmit} className="px-4 py-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] text-white rounded-lg font-medium text-sm transition-colors shadow-lg shadow-indigo-500/20">Submit for Approval</button>
                </div>
            </div>

            <div className="glass-panel border border-[var(--glass-border)] rounded-2xl overflow-hidden shadow-xl shadow-black/5">
                {/* Editor Toolbar */}
                <div className="border-b border-[var(--glass-border)] bg-[var(--bg-primary)]/50 p-3 flex flex-wrap items-center gap-2 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-1 bg-[var(--bg-secondary)] p-1 rounded-lg border border-[var(--glass-border)]">
                        <button className="p-1.5 text-[var(--text-primary)] bg-[var(--bg-tertiary)] rounded hover:bg-[var(--glass-bg)] transition-colors shadow-sm font-serif font-bold w-8 flex justify-center">H1</button>
                        <button className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors font-serif font-bold w-8 flex justify-center">H2</button>
                        <button className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors font-serif font-bold w-8 flex justify-center">H3</button>
                    </div>

                    <div className="w-px h-6 bg-[var(--glass-border)] mx-1"></div>

                    <div className="flex items-center gap-1">
                        <button onClick={() => setIsBold(!isBold)} className={`p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors ${isBold ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : ''}`} title="Bold">
                            <strong className="block w-4 h-4 text-center leading-none">B</strong>
                        </button>
                        <button onClick={() => setIsItalic(!isItalic)} className={`p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors italic ${isItalic ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : ''}`} title="Italic">
                            <span className="block w-4 h-4 text-center leading-none">I</span>
                        </button>
                        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors underline" title="Underline">
                            <span className="block w-4 h-4 text-center leading-none">U</span>
                        </button>
                    </div>

                    <div className="w-px h-6 bg-[var(--glass-border)] mx-1"></div>

                    <div className="flex items-center gap-1">
                        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors" title="Bullet List">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors" title="Number List">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
                        </button>
                        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors" title="Code Block">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                        </button>
                        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(99,102,241,0.1)] rounded transition-colors" title="Add Image">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </button>
                    </div>
                </div>

                {/* Editor Area */}
                <div className="p-6 md:p-12 min-h-[500px]">
                    <input
                        type="text"
                        placeholder="Document Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-3xl md:text-5xl font-bold bg-transparent border-none outline-none text-[var(--text-primary)] placeholder-[var(--text-tertiary)] mb-6"
                    />
                    <div className="flex gap-2 mb-8 items-center border-b border-[var(--glass-border)] pb-6 overflow-x-auto">
                        <span className="text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap">Tags:</span>
                        {tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--accent-primary)] rounded-full text-xs font-semibold text-[var(--accent-primary)] whitespace-nowrap">
                                {tag}
                            </span>
                        ))}
                        <button onClick={handleAddTag} className="px-3 py-1 flex items-center gap-1 bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-full text-xs font-semibold hover:border-[var(--accent-primary)] transition-colors text-[var(--text-tertiary)] whitespace-nowrap">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                            Add Tag
                        </button>
                    </div>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Start typing your knowledge base article..."
                        className={`w-full h-full min-h-[400px] bg-transparent border-none outline-none text-lg leading-relaxed text-[var(--text-primary)] placeholder-[var(--text-tertiary)] resize-none ${isBold ? 'font-bold' : ''} ${isItalic ? 'italic' : ''}`}
                    ></textarea>
                </div>
            </div>

            {/* Configuration Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl border border-[var(--glass-border)]">
                    <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-[var(--accent-warning)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Approval Workflow
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mb-4">Select reviewers who must approve this version before it goes live into the knowledge base.</p>
                    <div className="flex items-center p-3 bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl relative cursor-pointer hover:border-[var(--accent-warning)] transition-colors">
                        <div className="flex -space-x-2 mr-3">
                            <div className="w-8 h-8 rounded-full bg-[var(--bg-primary)] border border-[var(--glass-border)] flex items-center justify-center text-[10px] font-bold z-10">SH</div>
                        </div>
                        <span className="text-sm font-medium flex-1">Engineering Leads</span>
                        <svg className="w-5 h-5 text-[var(--text-tertiary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-[var(--glass-border)]">
                    <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-[var(--accent-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                        Version Control
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mb-4">Provide a brief changelog to describe what is changing in this new version payload.</p>
                    <input
                        type="text"
                        placeholder="e.g. Added section regarding OAuth2 migration"
                        className="w-full bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-sm focus:border-[var(--accent-success)] focus:outline-none transition-colors"
                    />
                </div>
            </div>

        </div>
    );
}
