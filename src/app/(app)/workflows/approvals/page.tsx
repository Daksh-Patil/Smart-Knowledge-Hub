"use client";
import { useState } from "react";

export default function ApprovalsWorkflow() {
    const [approvals, setApprovals] = useState([1, 2, 3]);
    const [activeTab, setActiveTab] = useState("Requires My Review");

    const handleAccept = (id: number) => {
        setApprovals(approvals.filter(a => a !== id));
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <header className="flex items-end justify-between border-b border-[var(--glass-border)] pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Pending Approvals</h1>
                    <p className="text-[var(--text-secondary)]">Review and manage knowledge base submissions requiring your authorization.</p>
                </div>
                <div className="flex bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl p-1">
                    <button onClick={() => setActiveTab("Requires My Review")} className={`px-4 py-2 rounded-lg text-sm transition-colors ${activeTab === 'Requires My Review' ? 'bg-[var(--bg-primary)] shadow font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'}`}>Requires My Review</button>
                    <button onClick={() => setActiveTab("All Pending")} className={`px-4 py-2 rounded-lg text-sm transition-colors ${activeTab === 'All Pending' ? 'bg-[var(--bg-primary)] shadow font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'}`}>All Pending</button>
                    <button onClick={() => setActiveTab("History")} className={`px-4 py-2 rounded-lg text-sm transition-colors ${activeTab === 'History' ? 'bg-[var(--bg-primary)] shadow font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'}`}>History</button>
                </div>
            </header>

            {/* Pending Items List */}
            <div className="space-y-6">

                {/* Review Request Card 1 */}
                {approvals.includes(1) && (
                    <div className="glass-panel border-l-4 border-l-[var(--accent-warning)] p-6 rounded-r-2xl border-t border-r border-b border-[var(--glass-border)] hover:shadow-lg transition-all relative overflow-hidden group animate-fade-in">
                        {/* Background glow for urgency */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[rgba(245,158,11,0.05)] rounded-full blur-3xl group-hover:bg-[rgba(245,158,11,0.1)] transition-colors pointer-events-none"></div>

                        <div className="flex justify-between items-start relative z-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--glass-border)] flex items-center justify-center text-sm font-bold shadow-md">SH</div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-lg font-bold text-[var(--text-primary)]">Microservices Architecture Guidelines (v3.3)</h3>
                                        <span className="px-2.5 py-1 bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] text-xs font-bold rounded-full uppercase tracking-wide border border-[rgba(245,158,11,0.2)]">Pending</span>
                                    </div>
                                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                                        <span className="font-semibold text-[var(--text-primary)]">Shashank</span> requested review • 2 hours ago • <span className="text-[var(--text-tertiary)]">Engineering Workspace</span>
                                    </p>

                                    {/* Changelog excerpt */}
                                    <div className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] p-4 rounded-xl text-sm mb-4">
                                        <p className="font-semibold mb-2 flex items-center gap-2">
                                            <svg className="w-4 h-4 text-[var(--accent-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                            Changelog Notes:
                                        </p>
                                        <p className="text-[var(--text-secondary)] italic">"Re-wrote the section on inter-service communication to mandate event-driven queues over direct REST calls to prevent cascading failures."</p>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="px-2 py-1 text-[10px] font-bold uppercase text-indigo-400 bg-[rgba(99,102,241,0.1)] rounded pointer-events-none">+ 142 lines added</span>
                                        <span className="px-2 py-1 text-[10px] font-bold uppercase text-[var(--accent-danger)] bg-[rgba(239,68,68,0.1)] rounded pointer-events-none">- 48 lines removed</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-2 min-w-[140px]">
                                <button onClick={() => handleAccept(1)} className="w-full bg-[var(--accent-success)] hover:bg-[#059669] text-white py-2.5 rounded-lg text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">Accept & Publish</button>
                                <button className="w-full bg-[var(--bg-tertiary)] hover:bg-[var(--glass-bg)] border border-[var(--glass-border)] py-2.5 rounded-lg text-sm font-semibold transition-all">Review Diff</button>
                                <button onClick={() => handleAccept(1)} className="w-full bg-transparent hover:bg-[rgba(239,68,68,0.1)] text-[var(--accent-danger)] py-2 rounded-lg text-sm font-semibold transition-all mt-2">Request Changes</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Review Request Card 2 */}
                {approvals.includes(2) && (
                    <div className="glass-panel border-l-4 border-l-[var(--text-tertiary)] p-6 rounded-r-2xl border-t border-r border-b border-[var(--glass-border)] hover:shadow-lg transition-all relative overflow-hidden group animate-fade-in">
                        <div className="flex justify-between items-start relative z-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--glass-border)] flex items-center justify-center text-sm font-bold shadow-md">AA</div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-lg font-bold text-[var(--text-primary)]">Q2 Onboarding Docs (v1.1)</h3>
                                        <span className="px-2.5 py-1 bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] text-xs font-bold rounded-full uppercase tracking-wide border border-[var(--glass-border)]">In Review</span>
                                    </div>
                                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                                        <span className="font-semibold text-[var(--text-primary)]">Aashima</span> requested review • Yesterday • <span className="text-[var(--text-tertiary)]">HR Workspace</span>
                                    </p>

                                    {/* Reviewers status */}
                                    <div className="flex items-center gap-4 text-sm bg-[var(--bg-secondary)] border border-[var(--glass-border)] w-fit px-4 py-2 rounded-full">
                                        <span className="font-semibold text-[var(--text-secondary)]">Reviewers:</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-full bg-[var(--accent-success)] flex items-center justify-center text-white"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>
                                            <span className="text-[var(--text-tertiary)]">Amit Kumar</span>
                                        </div>
                                        <span className="text-[var(--glass-border)]">|</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-full bg-[var(--accent-warning)] border-2 border-[var(--bg-primary)] flex items-center justify-center"></div>
                                            <span className="font-semibold text-[var(--text-primary)]">You (Pending)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-2 min-w-[140px]">
                                <button onClick={() => handleAccept(2)} className="w-full bg-[var(--accent-success)] hover:bg-[#059669] text-white py-2.5 rounded-lg text-sm font-bold shadow-md transition-all">Accept</button>
                                <button className="w-full bg-[var(--bg-tertiary)] hover:bg-[var(--glass-bg)] border border-[var(--glass-border)] py-2.5 rounded-lg text-sm font-semibold transition-all">Review Diff</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Review Request Card 3 */}
                {approvals.includes(3) && (
                    <div className="glass-panel border-l-4 border-l-[var(--accent-warning)] p-6 rounded-r-2xl border-t border-r border-b border-[var(--glass-border)] hover:shadow-lg transition-all relative overflow-hidden group animate-fade-in">
                        <div className="flex justify-between items-start relative z-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--glass-border)] flex items-center justify-center text-sm font-bold shadow-md">NI</div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-lg font-bold text-[var(--text-primary)]">Frontend Component Library Specs</h3>
                                        <span className="px-2.5 py-1 bg-[rgba(245,158,11,0.1)] text-[var(--accent-warning)] text-xs font-bold rounded-full uppercase tracking-wide border border-[rgba(245,158,11,0.2)]">Pending</span>
                                    </div>
                                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                                        <span className="font-semibold text-[var(--text-primary)]">Nishant</span> requested review • 5 hours ago • <span className="text-[var(--text-tertiary)]">Design Workspace</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 min-w-[140px]">
                                <button onClick={() => handleAccept(3)} className="w-full bg-[var(--accent-success)] hover:bg-[#059669] text-white py-2.5 rounded-lg text-sm font-bold shadow-md transition-all">Accept</button>
                                <button className="w-full bg-[var(--bg-tertiary)] hover:bg-[var(--glass-bg)] border border-[var(--glass-border)] py-2.5 rounded-lg text-sm font-semibold transition-all">Review Diff</button>
                            </div>
                        </div>
                    </div>
                )}

                {approvals.length === 0 && activeTab !== "History" && (
                    <div className="text-center text-[var(--text-secondary)] py-12">
                        You have no pending approvals.
                    </div>
                )}

                {activeTab === "History" && (
                    <div className="text-center text-[var(--text-secondary)] py-12">
                        Your approval history will appear here.
                    </div>
                )}

            </div>
        </div>
    );
}
