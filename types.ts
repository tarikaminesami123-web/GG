
export enum ViewState {
  HOME = 'HOME',
  TASKS = 'TASKS',
  MINE = 'MINE',
  FRIENDS = 'FRIENDS',
  SHOP = 'SHOP',
  PROFILE = 'PROFILE',
  LEADERBOARD = 'LEADERBOARD'
}

export type VIPStatus = 'NONE' | 'BRONZE' | 'SILVER' | 'GOLD';

export interface ActiveBooster {
  id: number;
  type: string;
  endTime: number;
}

export interface UserProfile {
  id: string;
  username: string;
  balance: number;
  energy: number;
  maxEnergy: number;
  level: number;
  miningActive: boolean;
  miningEndTime: number; // Timestamp
  claimableAmount: number;
  vipStatus: VIPStatus;
  activeBoosters: ActiveBooster[];
}

export interface Task {
  id: string;
  title: string;
  reward: number;
  type: 'SOCIAL' | 'DAILY' | 'PARTNER';
  icon: string;
  isCompleted: boolean;
  url?: string;
}

export interface Friend {
  id: string;
  username: string;
  tier: 1 | 2; // 1 = Direct (10%), 2 = Indirect (2.5%)
  earned: number;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  balance: number;
  rank: number;
  avatar?: string;
  badge?: string;
}

export interface ClickParticle {
  id: number;
  x: number;
  y: number;
  text?: string;
  color?: string;
  combo?: number;
}

export interface Ripple {
  id: number;
}

export interface ShopItem {
  id: number;
  name: string;
  price: number;
  tonPrice?: number;
  type: 'UPGRADE' | 'BOOSTER' | 'VIP';
  image: string;
  desc: string;
  payload?: string;
}