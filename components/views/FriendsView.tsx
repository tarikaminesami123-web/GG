import React from 'react';
import { ViewState, Friend } from '../../types';
import { MOCK_FRIENDS } from '../../constants';
import { Users, Copy, Sparkles, ChevronRight } from 'lucide-react';
import { HolidayLights, SnowSystem } from '../ui/ParticleSystems';
import { Icon3D } from '../ui/Icon3D';

export const FriendsView: React.FC<{ setView: (v: ViewState) => void }> = ({ setView }) => {
    const handleCopyLink = () => {
        if (window.navigator?.vibrate) window.navigator.vibrate(50);
        // Mock copy
    };

    return (
        <div className="px-6 pt-12 pb-32 animate-fadeIn relative z-10 h-full overflow-y-auto custom-scrollbar">
            <HolidayLights />
            <SnowSystem />

            {/* Dynamic Background */}
            <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-purple-900/40 via-black to-transparent z-0 pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col items-center mb-8 relative z-20">
                <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center border border-purple-500/20 mb-4 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                    <Icon3D src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Handshake.png" size={48} fallbackIcon={Users} />
                </div>
                <h2 className="text-3xl font-mono font-bold text-white tracking-widest text-center">ALLIANCE</h2>
                <p className="text-sm text-mono-dim text-center mt-2 max-w-[250px]">
                    Expand your network. Earn 10% from direct invites and 2.5% from their invites.
                </p>
            </div>

            {/* Invite Action */}
            <div className="void-glass p-5 rounded-2xl border border-purple-500/30 mb-8 relative z-20 overflow-hidden">
                <div className="absolute inset-0 bg-purple-500/5 animate-pulse-slow" />
                <div className="flex justify-between items-center gap-4 relative z-10">
                    <div className="flex flex-col">
                        <span className="text-xs text-purple-300 font-bold uppercase tracking-wider mb-1">Your Invite Link</span>
                        <span className="text-[10px] text-mono-dim font-mono bg-black/50 px-2 py-1 rounded border border-white/5">t.me/void_bot?start=user_x</span>
                    </div>
                    <button
                        onClick={handleCopyLink}
                        className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.4)] active:scale-95 transition-all hover:bg-purple-500"
                    >
                        <Copy size={18} className="text-white" />
                    </button>
                </div>
                <button className="w-full mt-4 py-3 bg-white text-purple-950 font-bold uppercase tracking-widest rounded-xl shadow-lg active:scale-[0.98] transition-all hover:bg-gray-100 flex items-center justify-center gap-2">
                    <Sparkles size={16} /> Invite Friends
                </button>
            </div>

            {/* Friends List */}
            <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pl-1 border-l-2 border-purple-500 pl-3">Your Network ({MOCK_FRIENDS.length})</h3>

                {MOCK_FRIENDS.map((friend) => (
                    <div key={friend.id} className="void-glass p-3 rounded-xl flex items-center justify-between border border-white/5 hover:border-purple-500/30 transition-all group">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black p-0.5 border border-white/10">
                                <Icon3D src={`https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/${friend.id === 'f1' ? 'Woman' : 'Man'}%20Technologist.png`} size={32} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">{friend.username}</span>
                                <span className="text-[9px] text-mono-dim uppercase tracking-wider">
                                    {friend.tier === 1 ? 'Direct Recruit' : 'Network Extended'}
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-mono font-bold text-green-400">+{friend.earned.toLocaleString()}</div>
                            <div className="text-[8px] text-mono-dim">EARNED</div>
                        </div>
                    </div>
                ))}

                {MOCK_FRIENDS.length === 0 && (
                    <div className="text-center py-10 opacity-50">
                        <Users size={40} className="mx-auto mb-2 text-white/20" />
                        <p className="text-xs text-mono-dim">No recruits yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
