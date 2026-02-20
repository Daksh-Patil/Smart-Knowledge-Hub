"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Workspaces() {
    const router = useRouter();
    const [workspaces, setWorkspaces] = useState([
        {
            id: 1,
            name: "Engineering",
            initial: "E",
            color: "from-blue-500 to-indigo-600",
            status: "Active",
            statusColor: "emerald-400",
            members: 24,
            entries: 1048,
            pending: 3,
            memberInitials: ["SH", "P", "+22"]
        },
        {
            id: 2,
            name: "Marketing",
            initial: "M",
            color: "from-emerald-500 to-teal-600",
            status: "Inactive",
            statusColor: "gray-400",
            members: 8,
            entries: 256,
            pending: 0,
            memberInitials: ["R", "LW", "+6"]
        }
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newWorkspaceName, setNewWorkspaceName] = useState("");

    const handleCreateWorkspace = () => {
        if (!newWorkspaceName.trim()) return;
        const newWs = {
            id: Date.now(),
            name: newWorkspaceName,
            initial: newWorkspaceName.charAt(0).toUpperCase(),
            color: "from-purple-500 to-pink-600",
            status: "Active",
            statusColor: "emerald-400",
            members: 1,
            entries: 0,
            pending: 0,
            memberInitials: ["SH"]
        };
        setWorkspaces([...workspaces, newWs]);
        setIsModalOpen(false);
        setNewWorkspaceName("");
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <header className="flex items-end justify-between border-b border-[var(--glass-border)] pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Workspaces</h1>
                    <p className="text-[var(--text-secondary)]">Manage your team's isolated environments and members.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    Create Workspace
                </button>
            </header>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workspaces.map((ws) => (
                    <div onClick={() => router.push('/workspaces/knowledge')} key={ws.id} className="glass-panel p-6 group hover:border-blue-500/50 transition-all cursor-pointer relative overflow-hidden">
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ws.color} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                                {ws.initial}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">{ws.name}</h3>
                                <p className={`text-xs text-${ws.statusColor} font-medium flex items-center gap-1`}>
                                    <span className={`w-1.5 h-1.5 rounded-full bg-${ws.statusColor}`}></span> {ws.status}
                                </p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm border-b border-[var(--glass-border)] pb-2">
                                <span className="text-[var(--text-tertiary)]">Members</span>
                                <span className="font-medium text-[var(--text-primary)]">{ws.members}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm border-b border-[var(--glass-border)] pb-2">
                                <span className="text-[var(--text-tertiary)]">Knowledge Entries</span>
                                <span className="font-medium text-[var(--text-primary)]">{ws.entries}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm pb-2">
                                <span className="text-[var(--text-tertiary)]">Pending Approvals</span>
                                <span className="font-medium text-amber-500">{ws.pending}</span>
                            </div>
                        </div>

                        <div className="mt-6 flex -space-x-2">
                            {ws.memberInitials.map((initial, i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--bg-primary)] flex items-center justify-center text-[10px] font-bold">
                                    {initial}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="glass-panel p-8 w-full max-w-md animate-fade-up">
                        <h2 className="text-2xl font-bold mb-6">Create Workspace</h2>
                        <div className="mb-6">
                            <label className="block text-sm text-[var(--text-secondary)] mb-2">Workspace Name</label>
                            <input
                                type="text"
                                value={newWorkspaceName}
                                onChange={(e) => setNewWorkspaceName(e.target.value)}
                                autoFocus
                                className="w-full bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                placeholder="e.g. Design Team"
                            />
                        </div>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-5 py-2.5 rounded-xl font-medium text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateWorkspace}
                                className="px-5 py-2.5 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all"
                            >
                                Create
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
