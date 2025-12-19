import React, { useState, useEffect, useRef } from 'react';
import { ViewState, UserProfile, Task, ClickParticle, Ripple, VIPStatus } from './types';
import { INITIAL_USER, TASKS_DATA, SHOP_ITEMS } from './constants';

import { HomeView } from './components/views/HomeView';
import { LeaderboardView } from './components/views/LeaderboardView';
import { ShopView } from './components/views/ShopView';
import { ProfileView } from './components/views/ProfileView';
import { TasksView } from './components/views/TasksView';
import { FriendsView } from './components/views/FriendsView';
import { BottomMenu } from './components/ui/BottomMenu';

// --- Main App Logic ---

export default function App() {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [tasks, setTasks] = useState<Task[]>(TASKS_DATA);

  // Event State
  const [clicks, setClicks] = useState<ClickParticle[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  // Combo State
  const [combo, setCombo] = useState(0);
  const comboTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapTime = useRef(0);

  useEffect(() => {
    // Game Loop
    const interval = setInterval(() => {
      setUser(prev => {
        const newEnergy = Math.min(prev.maxEnergy, prev.energy + (prev.miningActive ? 0.5 : 2));
        let newClaimable = prev.claimableAmount;
        if (prev.miningActive && Date.now() < prev.miningEndTime) {
          newClaimable += 2.5;
        }
        return { ...prev, energy: newEnergy, claimableAmount: newClaimable };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentView]);

  // --- Actions ---

  const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
    const isEmpty = user.energy < 2;
    const touch = 'touches' in e ? e.touches[0] : e as React.MouseEvent;
    const now = Date.now();

    if (window.navigator?.vibrate) window.navigator.vibrate([10, 30, 10]);

    // -- Combo Logic --
    let newCombo = combo;
    if (now - lastTapTime.current < 400) {
      newCombo = combo + 1;
    } else {
      newCombo = 1;
    }
    setCombo(newCombo);
    lastTapTime.current = now;

    if (comboTimer.current) clearTimeout(comboTimer.current);
    comboTimer.current = setTimeout(() => setCombo(0), 1000);

    const intensityScale = Math.min(1 + newCombo * 0.02, 1.2);
    const target = e.currentTarget as HTMLElement;
    target.animate([
      { transform: 'scale(1)', filter: 'brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))' },
      { transform: `scale(${0.94 / intensityScale})`, filter: 'brightness(1.8) drop-shadow(0 0 30px rgba(255,255,255,0.6))' },
      { transform: `scale(${1.02 * intensityScale})`, filter: 'brightness(1.2) drop-shadow(0 0 15px rgba(255,255,255,0.3))' },
      { transform: 'scale(1)', filter: 'brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))' }
    ], {
      duration: 300,
      easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
      fill: 'none'
    });

    // Ripple
    const rid = now;
    setRipples(prev => [...prev, { id: rid }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== rid)), 600);

    if (isEmpty) return;

    // Reward
    const finalReward = 1;

    let tapColor = '#ffffff';
    if (newCombo >= 10) tapColor = '#a5f3fc'; // Light Cyan
    if (newCombo >= 25) tapColor = '#22d3ee'; // Cyan
    if (newCombo >= 50) tapColor = '#e879f9'; // Magenta

    const id = now + Math.random();
    setClicks(prev => [
      ...prev,
      { id, x: touch.clientX, y: touch.clientY, text: `+${finalReward}`, color: tapColor, combo: newCombo },
      { id: id + 1, x: touch.clientX + (Math.random() * 40 - 20), y: touch.clientY + (Math.random() * 40 - 20), color: '#ffffff' }
    ]);
    setTimeout(() => setClicks(prev => prev.filter(c => c.id !== id && c.id !== id + 1)), 800);

    setUser(prev => ({ ...prev, balance: prev.balance + finalReward, energy: prev.energy - 2 }));
  };

  const handleBuyItem = (price: number) => {
    if (user.balance >= price) {
      if (window.navigator?.vibrate) window.navigator.vibrate([50, 50]);
      setUser(prev => ({ ...prev, balance: prev.balance - price }));
    } else {
      if (window.navigator?.vibrate) window.navigator.vibrate(200);
    }
  }

  const handlePurchaseSuccess = async (itemId: number, txHash: string) => {
    // In a real app, this would be a fetch call to your backend
    console.log(`Verifying transaction: ${txHash} for item: ${itemId}`);

    // Simulate backend delay & verification
    setTimeout(() => {
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item) return;

      setUser(prev => {
        const newUser = { ...prev };

        if (item.type === 'VIP') {
          newUser.vipStatus = item.name.split(' ')[1].toUpperCase() as VIPStatus;
        } else if (item.type === 'BOOSTER') {
          const duration = item.id === 101 ? 3600 : item.id === 103 ? 86400 : 0;
          if (duration > 0) {
            newUser.activeBoosters = [
              ...newUser.activeBoosters,
              { id: item.id, type: item.name, endTime: Date.now() + duration * 1000 }
            ];
          }
          if (item.id === 102) newUser.energy = newUser.maxEnergy; // Refill
        }

        return newUser;
      });

      if (window.navigator?.vibrate) window.navigator.vibrate([20, 100, 20]);
      window.Telegram?.WebApp?.showAlert(`Purchase Successful: ${item.name} activated!`);
    }, 2000);
  };

  const handleTaskComplete = (taskId: string | number) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.isCompleted) {
      if (window.navigator?.vibrate) window.navigator.vibrate([20, 50, 20]);

      // Update user balance
      setUser(prev => ({ ...prev, balance: prev.balance + task.reward }));

      // Mark task as completed
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, isCompleted: true } : t));
    }
  }

  // --- Router ---

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <HomeView user={user} setView={setView} combo={combo} clicks={clicks} ripples={ripples} handleTap={handleTap} />;
      case ViewState.LEADERBOARD:
        return <LeaderboardView user={user} setView={setView} />;
      case ViewState.SHOP:
        return <ShopView user={user} setView={setView} handleBuyItem={handleBuyItem} onPurchaseSuccess={handlePurchaseSuccess} />;
      case ViewState.PROFILE:
        return <ProfileView user={user} setView={setView} />;
      case ViewState.TASKS:
        return <TasksView setView={setView} tasks={tasks} handleTaskComplete={handleTaskComplete} />;
      case ViewState.FRIENDS:
        return <FriendsView setView={setView} />;
      default:
        return <HomeView user={user} setView={setView} combo={combo} clicks={clicks} ripples={ripples} handleTap={handleTap} />;
    }
  };

  return (
    <div className="bg-black h-screen w-screen overflow-hidden font-mono text-white select-none pb-24">
      {renderView()}
      <BottomMenu currentView={currentView} setView={setView} />
    </div>
  );
}