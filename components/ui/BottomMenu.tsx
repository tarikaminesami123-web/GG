import React from 'react';
import { ViewState } from '../../types';
import { Home, Trophy, Users, ClipboardList, ShoppingBag, User } from 'lucide-react';
import clsx from 'clsx';

interface BottomMenuProps {
    currentView: ViewState;
    setView: (view: ViewState) => void;
}

export const BottomMenu: React.FC<BottomMenuProps> = ({ currentView, setView }) => {
    const menuItems = [
        { id: ViewState.HOME, label: 'Mine', icon: Home },
        { id: ViewState.LEADERBOARD, label: 'Top', icon: Trophy },
        { id: ViewState.TASKS, label: 'Tasks', icon: ClipboardList },
        { id: ViewState.FRIENDS, label: 'Friends', icon: Users },
        { id: ViewState.SHOP, label: 'Market', icon: ShoppingBag },
    ];

    return (
        <div className="fixed bottom-4 left-4 right-4 z-50">
            <div className="bg-[#111111]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center justify-around p-2">
                {menuItems.map((item) => {
                    const isActive = currentView === item.id;
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => {
                                if (window.navigator?.vibrate) window.navigator.vibrate(10);
                                setView(item.id);
                            }}
                            className={clsx(
                                "relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 w-16",
                                isActive ? "text-white" : "text-white/40 hover:text-white/70"
                            )}
                        >
                            {/* Active Indicator */}
                            {isActive && (
                                <div className="absolute inset-0 bg-white/5 rounded-xl animate-fadeIn" />
                            )}

                            <Icon
                                size={22}
                                className={clsx(
                                    "mb-1 transition-transform duration-300",
                                    isActive ? "scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" : ""
                                )}
                                strokeWidth={isActive ? 2.5 : 2}
                            />
                            <span className="text-[9px] font-bold font-mono tracking-wide">{item.label}</span>

                            {isActive && (
                                <div className="absolute -bottom-1 w-1 h-1 bg-white rounded-full box-shadow-[0_0_5px_white]" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
