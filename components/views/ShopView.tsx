import React from 'react';
import { ViewState, UserProfile, ShopItem } from '../../types';
import { SHOP_ITEMS } from '../../constants';
import { X, ShoppingBag, Snowflake, Gift, ChevronRight, Lock } from 'lucide-react';
import { HolidayLights, SnowSystem } from '../ui/ParticleSystems';
import { Icon3D } from '../ui/Icon3D';
import { GhostLabel } from '../ui/GhostLabel';
import { useTonConnectUI, useTonWallet } from '@tonconnect/ui-react';
import { beginCell } from '@ton/ton';

export const ShopView: React.FC<{ user: UserProfile; setView: (v: ViewState) => void; handleBuyItem: (price: number) => void; onPurchaseSuccess: (itemId: number, hash: string) => void }> = ({ user, setView, handleBuyItem, onPurchaseSuccess }) => {
    const [tonConnectUI] = useTonConnectUI();
    const wallet = useTonWallet();

    const MERCHANT_WALLET = "UQBAI4p8k39kr1ZSFI438iXA-ABLmTquYZ39uE5q-u77vfO8";

    const handleTonPayment = async (item: ShopItem) => {
        if (!wallet) {
            tonConnectUI.openModal();
            return;
        }

        if (!item.tonPrice) {
            handleBuyItem(item.price);
            return;
        }

        // TON Transaction Request per Requirements
        const transaction = {
            validUntil: Math.floor(Date.now() / 1000) + 120, // 2 mins
            messages: [
                {
                    address: MERCHANT_WALLET,
                    amount: (item.tonPrice * 1000000000).toString(), // Nanotons (10^9)
                    payload: item.payload ? beginCell().storeUint(0, 32).storeStringTail(item.payload).endCell().toBoc().toString('base64') : undefined
                },
            ],
        };

        try {
            const result = await tonConnectUI.sendTransaction(transaction);
            if (result && result.boc) {
                // Verification hash from Boc if necessary, or result contains it
                onPurchaseSuccess(item.id, "transaction_id_simulated");
                if (window.navigator?.vibrate) window.navigator.vibrate([100, 50, 100]);
            }
        } catch (e) {
            console.error("Payment failed", e);
            window.Telegram?.WebApp?.showAlert("Payment Cancelled or Failed.");
        }
    };

    return (
        <div className="px-6 pt-12 pb-32 animate-fadeIn relative z-20 h-full overflow-y-auto custom-scrollbar">
            {/* Close Button */}
            <div className="absolute top-6 right-6 z-50">
                <button onClick={() => setView(ViewState.HOME)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all backdrop-blur-md border border-white/10">
                    <X size={20} className="text-white" />
                </button>
            </div>

            <HolidayLights />
            <SnowSystem />

            {/* Header */}
            <div className="flex flex-col items-center mb-8 relative z-10">
                <div className="w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/20 mb-4 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                    <Icon3D src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Shopping%20Bags.png" size={48} fallbackIcon={ShoppingBag} />
                </div>
                <h2 className="text-3xl font-mono font-bold text-white tracking-widest text-center">ELITE SHOP</h2>
                <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-mono-light uppercase tracking-widest">Merchant: {MERCHANT_WALLET.slice(0, 4)}...{MERCHANT_WALLET.slice(-4)}</span>
                </div>
            </div>

            {/* User Stat Section */}
            <div className="sticky top-0 z-30 bg-void-bg/80 backdrop-blur-xl border-b border-white/10 -mx-6 px-6 py-3 flex justify-between items-center mb-6">
                <div className="flex flex-col">
                    <span className="text-[8px] text-mono-dim font-bold uppercase tracking-wider">Status</span>
                    <span className="text-[10px] text-cyan-400 font-bold font-mono tracking-widest uppercase">{user.vipStatus !== 'NONE' ? `${user.vipStatus} VIP` : 'Standard'}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Snowflake size={14} className="text-cyan-400" />
                    <span className="text-lg font-mono font-bold text-white">{user.balance.toLocaleString()}</span>
                </div>
            </div>

            {/* VIP TIERS TAB */}
            <GhostLabel text="VIP Privilege" />
            <div className="grid grid-cols-1 gap-4 mb-8">
                {SHOP_ITEMS.filter(i => i.type === 'VIP').map(item => (
                    <div key={item.id} onClick={() => handleTonPayment(item)} className="void-glass p-4 rounded-2xl border border-white/5 flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                            <Icon3D src={item.image} size={50} className="group-hover:rotate-12 transition-transform" />
                            <div>
                                <h4 className="text-sm font-bold text-white">{item.name}</h4>
                                <p className="text-[9px] text-mono-dim">{item.desc}</p>
                            </div>
                        </div>
                        <button className="px-4 py-2 bg-white text-black text-[10px] font-bold rounded-lg uppercase tracking-widest group-hover:bg-cyan-400 transition-colors">
                            {item.tonPrice} TON
                        </button>
                    </div>
                ))}
            </div>

            <GhostLabel text="TON Boosters" />
            <div className="grid grid-cols-2 gap-3 mb-8">
                {SHOP_ITEMS.filter(i => i.type === 'BOOSTER').map((item) => (
                    <div
                        key={item.id}
                        onClick={() => handleTonPayment(item)}
                        className="void-glass rounded-2xl p-3 flex flex-col justify-between border border-white/5 hover:border-cyan-500/50 cursor-pointer active:scale-[0.98] transition-all group"
                    >
                        <div className="flex justify-center mb-3">
                            <Icon3D src={item.image} size={50} className="mix-blend-screen" />
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-white text-xs mb-1">{item.name}</div>
                            <div className="text-[8px] text-mono-dim mb-2 uppercase">{item.desc}</div>
                            <div className="py-1.5 bg-white/5 rounded-lg text-[10px] font-mono text-cyan-300 font-bold">
                                {item.tonPrice} TON
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <GhostLabel text="Upgrades" />
            <div className="grid grid-cols-2 gap-3 pb-10">
                {SHOP_ITEMS.filter(i => i.type === 'UPGRADE').map((item) => (
                    <div
                        key={item.id}
                        onClick={() => handleTonPayment(item)}
                        className={`void-glass rounded-2xl p-3 flex flex-col justify-between border border-white/5 transition-all group ${user.balance >= item.price ? 'cursor-pointer hover:border-cyan-500/50' : 'opacity-60 grayscale'}`}
                    >
                        <div className="flex justify-center mb-3">
                            <Icon3D src={item.image} size={50} className="mix-blend-screen" />
                        </div>
                        <div>
                            <div className="font-bold text-white text-xs mb-1">{item.name}</div>
                            <div className="text-[8px] text-mono-dim mb-2">{item.desc}</div>
                            <button className={`w-full py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest ${user.balance >= item.price ? 'bg-white text-black' : 'bg-white/5 text-white/20'}`}>
                                {item.price.toLocaleString()}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
