"use client";
import { useState } from "react";

export default function Forums() {
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [activeChannel, setActiveChannel] = useState("general");

    const handleSend = () => {
        if (!newMessage.trim()) return;
        setMessages([...messages, {
            id: Date.now(),
            text: newMessage,
            author: "Shashank",
            initials: "SH",
            time: "Just now"
        }]);
        setNewMessage("");
    };

    return (
        <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-4 md:gap-6 animate-fade-in">
            {/* Channels Sidebar */}
            <div className="hidden md:flex w-64 glass-panel flex-col h-full overflow-hidden shrink-0">
                <div className="p-4 border-b border-[var(--glass-border)]">
                    <h2 className="font-bold text-lg mb-1">Discussions</h2>
                    <p className="text-xs text-[var(--text-tertiary)]">Engineering Workspace</p>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-6">
                    <div>
                        <div className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2 px-2 flex justify-between items-center">
                            Channels
                            <button className="hover:text-[var(--text-primary)] transition-colors">+</button>
                        </div>
                        <div className="space-y-1">
                            <button onClick={() => setActiveChannel("general")} className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeChannel === 'general' ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}>
                                <span className="text-[var(--text-tertiary)]">#</span> general
                            </button>
                            <button onClick={() => setActiveChannel("architecture")} className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeChannel === 'architecture' ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}>
                                <span className="text-[var(--text-tertiary)]">#</span> architecture
                            </button>
                            <button onClick={() => setActiveChannel("api-design")} className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm flex items-center gap-2 relative transition-colors ${activeChannel === 'api-design' ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}>
                                <span className="text-[var(--text-tertiary)]">#</span> api-design
                                <span className="absolute right-2 w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span>
                            </button>
                            <button onClick={() => setActiveChannel("random")} className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeChannel === 'random' ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}>
                                <span className="text-[var(--text-tertiary)]">#</span> random
                            </button>
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2 px-2 flex justify-between items-center">
                            Direct Messages
                            <button className="hover:text-[var(--text-primary)] transition-colors">+</button>
                        </div>
                        <div className="space-y-1">
                            <button className="w-full text-left px-3 py-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors font-medium text-sm flex items-center gap-2">
                                <div className="relative">
                                    <div className="w-5 h-5 rounded bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-[8px] font-bold">AA</div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--accent-success)] border border-[var(--bg-primary)]"></div>
                                </div>
                                Aashima
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors font-medium text-sm flex items-center gap-2">
                                <div className="relative">
                                    <div className="w-5 h-5 rounded bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-[8px] font-bold">AK</div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--text-tertiary)] border border-[var(--bg-primary)]"></div>
                                </div>
                                Amit Kumar
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors font-medium text-sm flex items-center gap-2">
                                <div className="relative">
                                    <div className="w-5 h-5 rounded bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-[8px] font-bold">NI</div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--accent-warning)] border border-[var(--bg-primary)]"></div>
                                </div>
                                Nishant
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors font-medium text-sm flex items-center gap-2">
                                <div className="relative">
                                    <div className="w-5 h-5 rounded bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-[8px] font-bold">DP</div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--text-tertiary)] border border-[var(--bg-primary)]"></div>
                                </div>
                                Daksh Patil
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 glass-panel flex flex-col h-full overflow-hidden relative">
                {/* Chat Header */}
                <div className="p-4 border-b border-[var(--glass-border)] flex justify-between items-center bg-[var(--bg-primary)]/50 backdrop-blur-md absolute top-0 w-full z-10">
                    <div>
                        <h2 className="font-bold text-lg flex items-center gap-2">
                            <span className="text-[var(--text-tertiary)]">#</span> {activeChannel}
                        </h2>
                        <p className="text-xs text-[var(--text-tertiary)]">Company-wide announcements and work-based matters</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            <div className="w-7 h-7 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--bg-primary)] flex items-center justify-center text-[9px] font-bold z-30">SH</div>
                            <div className="w-7 h-7 rounded-full bg-[var(--bg-tertiary)] border-2 border-[var(--bg-primary)] flex items-center justify-center text-[9px] font-bold z-20">AA</div>
                            <div className="w-7 h-7 rounded-full bg-[var(--glass-bg)] border-2 border-[var(--bg-primary)] flex items-center justify-center text-[9px] font-bold z-10 text-[var(--text-secondary)]">+22</div>
                        </div>
                        <button className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </button>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 pt-24 space-y-6">
                    <div className="text-center my-6 relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[var(--glass-border)]"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="px-2 bg-[var(--glass-bg)] text-[var(--text-tertiary)] rounded-full border border-[var(--glass-border)]">Today</span>
                        </div>
                    </div>

                    {/* Message Group */}
                    <div className="flex gap-4 group hover:bg-[var(--bg-tertiary)] -mx-4 px-4 py-2 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded shadow-md bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">SH</div>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-bold text-[var(--text-primary)] hover:underline cursor-pointer">Shashank</span>
                                <span className="text-xs text-[var(--text-tertiary)]">10:23 AM</span>
                            </div>
                            <div className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                                Hey team, the new deployment is rolling out to staging. Please check your respective services and let me know if there are any issues.
                            </div>

                            {/* Thread Reply */}
                            <div className="mt-3 flex items-center gap-2">
                                <div className="flex -space-x-1">
                                    <div className="w-5 h-5 rounded bg-[var(--bg-tertiary)] border border-[var(--bg-primary)] flex items-center justify-center text-[8px] font-bold z-10">AA</div>
                                    <div className="w-5 h-5 rounded bg-[var(--bg-secondary)] border border-[var(--bg-primary)] flex items-center justify-center text-[8px] font-bold z-0">AK</div>
                                </div>
                                <span className="text-xs text-[var(--accent-primary)] font-semibold hover:underline cursor-pointer">3 replies</span>
                                <span className="text-xs text-[var(--text-tertiary)]">Last reply today at 10:45 AM</span>
                            </div>
                        </div>
                    </div>

                    {/* Message Group */}
                    <div className="flex gap-4 group hover:bg-[var(--bg-tertiary)] -mx-4 px-4 py-2 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded shadow-md bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">AA</div>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-bold text-[var(--text-primary)] hover:underline cursor-pointer">Aashima</span>
                                <span className="text-xs text-[var(--text-tertiary)]">11:05 AM</span>
                            </div>
                            <div className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                                Looks good on my end. The new knowledge continuity pipeline is syncing perfectly.
                            </div>
                            <div className="mt-2 flex gap-1">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--bg-primary)] border border-[var(--glass-border)] text-xs cursor-pointer hover:border-[var(--accent-primary)] hover:bg-[rgba(99,102,241,0.1)] transition-colors">
                                    🚀 2
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--bg-primary)] border border-[var(--glass-border)] text-xs cursor-pointer hover:border-[var(--accent-primary)] hover:bg-[rgba(99,102,241,0.1)] transition-colors">
                                    💯 1
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 group hover:bg-[var(--bg-tertiary)] -mx-4 px-4 py-2 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded shadow-md bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">DP</div>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-bold text-[var(--text-primary)] hover:underline cursor-pointer">Daksh Patil</span>
                                <span className="text-xs text-[var(--text-tertiary)]">11:15 AM</span>
                            </div>
                            <div className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                                Let's also ensure we update the legacy documentation regarding the auth flow so nobody gets confused.
                            </div>
                        </div>
                    </div>

                    {messages.map((msg) => (
                        <div key={msg.id} className="flex gap-4 group hover:bg-[var(--bg-tertiary)] -mx-4 px-4 py-2 rounded-xl transition-colors">
                            <div className="w-10 h-10 rounded shadow-md bg-[var(--bg-secondary)] border border-[var(--glass-border)] flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">{msg.initials}</div>
                            <div className="flex-1">
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className="font-bold text-[var(--text-primary)] hover:underline cursor-pointer">{msg.author}</span>
                                    <span className="text-xs text-[var(--text-tertiary)]">{msg.time}</span>
                                </div>
                                <div className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-[var(--bg-primary)]/50 backdrop-blur-md border-t border-[var(--glass-border)]">
                    <div className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-xl overflow-hidden focus-within:border-[var(--accent-primary)] focus-within:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all">
                        <div className="flex items-center gap-2 p-2 border-b border-[var(--glass-border)] bg-[var(--bg-primary)]/50">
                            <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors">
                                <strong className="block w-4 text-center">B</strong>
                            </button>
                            <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors italic">
                                <span className="block w-4 text-center">I</span>
                            </button>
                            <div className="w-px h-4 bg-[var(--glass-border)] mx-1"></div>
                            <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                            </button>
                        </div>
                        <textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            className="w-full bg-transparent border-none p-4 outline-none resize-none text-[15px] max-h-32 min-h-[80px]"
                            placeholder="Message #general..."
                        ></textarea>
                        <div className="flex justify-between items-center p-2 bg-[var(--bg-primary)]/50">
                            <div className="flex gap-1">
                                <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] rounded transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                                </button>
                                <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--accent-warning)] rounded transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </button>
                            </div>
                            <button onClick={handleSend} className="bg-[var(--accent-primary)] text-white p-1.5 rounded-lg hover:bg-[var(--accent-secondary)] transition-colors shadow-md">
                                <svg className="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
