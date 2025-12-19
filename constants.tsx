import { Task, UserProfile, LeaderboardEntry, ShopItem } from "./types";

export const INITIAL_USER: UserProfile = {
  id: 'user_x',
  username: 'EarlyAdopter',
  balance: 12500,
  energy: 1000,
  maxEnergy: 1000,
  level: 1,
  miningActive: false,
  miningEndTime: 0,
  claimableAmount: 0,
  vipStatus: 'NONE',
  activeBoosters: []
};

export const TASKS_DATA: Task[] = [
  {
    id: '1',
    title: 'Join Community Channel',
    reward: 5000,
    type: 'SOCIAL',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Loudspeaker.png',
    isCompleted: false,
    url: 'https://t.me/telegram'
  },
  {
    id: '2',
    title: 'Follow on X (Twitter)',
    reward: 2500,
    type: 'SOCIAL',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Bird.png',
    isCompleted: false,
    url: 'https://twitter.com'
  },
  {
    id: '3',
    title: 'Connect TON Wallet',
    reward: 10000,
    type: 'PARTNER',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Money%20Bag.png',
    isCompleted: false
  },
  {
    id: '4',
    title: 'Daily Check-in',
    reward: 1000,
    type: 'DAILY',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Spiral%20Calendar.png',
    isCompleted: false
  },
  {
    id: '5',
    title: 'Invite 3 Friends',
    reward: 25000,
    type: 'SOCIAL',
    icon: 'https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Handshake.png',
    isCompleted: false
  },
];

export const MOCK_FRIENDS = [
  { id: 'f1', username: 'DegenAlice', tier: 1, earned: 45000 },
  { id: 'f2', username: 'CryptoBob', tier: 1, earned: 12000 },
  { id: 'f3', username: 'LateDave', tier: 2, earned: 2500 }, // Tier 2 referral
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'u1', username: 'Satoshi_N', balance: 2500000, rank: 1, badge: 'Genesis' },
  { id: 'u2', username: 'DurovsCat', balance: 1800000, rank: 2, badge: 'OG' },
  { id: 'u3', username: 'TonWhale', balance: 1200000, rank: 3 },
  { id: 'u4', username: 'CryptoNinja', balance: 950000, rank: 4 },
  { id: 'u5', username: 'MoonBoi', balance: 800000, rank: 5 },
  { id: 'u6', username: 'GemHunter', balance: 750000, rank: 6 },
  { id: 'u7', username: 'PixelArt', balance: 600000, rank: 7 },
  { id: 'u8', username: 'TraderJoe', balance: 550000, rank: 8 },
  { id: 'u9', username: 'HodlGang', balance: 400000, rank: 9 },
  { id: 'u10', username: 'PaperHands', balance: 350000, rank: 10 },
];

export const LEVEL_THRESHOLDS = [
  { level: 1, name: 'Bronze', min: 0 },
  { level: 2, name: 'Silver', min: 50000 },
  { level: 3, name: 'Gold', min: 250000 },
  { level: 4, name: 'Platinum', min: 1000000 },
  { level: 5, name: 'Diamond', min: 10000000 },
];

export const SHOP_ITEMS: ShopItem[] = [
  // TON Boosters
  { id: 101, name: "Tap Multiplier", price: 0, tonPrice: 0.2, type: 'BOOSTER', image: "/assets/plasma_battery.png", desc: "x2 Tap Strength (1h)", payload: "buy_booster_tap_2x" },
  { id: 102, name: "Energy Refill", price: 0, tonPrice: 0.1, type: 'BOOSTER', image: "/assets/plasma_battery.png", desc: "Instant 100% Refill", payload: "buy_booster_refill" },
  { id: 103, name: "Passive Boost", price: 0, tonPrice: 1.0, type: 'BOOSTER', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Crystal%20Ball.png", desc: "+10/sec Mining (24h)", payload: "buy_booster_passive" },

  // VIP Tiers (TON Only)
  { id: 201, name: "VIP Bronze", price: 0, tonPrice: 0.5, type: 'VIP', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Trident%20Emblem.png", desc: "+20% Mining Efficiency", payload: "buy_vip_bronze" },
  { id: 202, name: "VIP Silver", price: 0, tonPrice: 1.5, type: 'VIP', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Shield.png", desc: "+50% Mining Efficiency", payload: "buy_vip_silver" },
  { id: 203, name: "VIP Gold", price: 0, tonPrice: 5.0, type: 'VIP', image: "/assets/frost_token.png", desc: "+100% Mining Efficiency", payload: "buy_vip_gold" },

  // Standard Upgrades (In-game balance)
  { id: 1, name: "Sugar Twist", price: 2500, type: 'UPGRADE', image: "/assets/plasma_battery.png", desc: "Refills 50% Energy" },
  { id: 2, name: "Frost Spark", price: 5000, type: 'UPGRADE', image: "/assets/frost_token.png", desc: "+1 Energy Regen/s" },
  { id: 3, name: "Swirl Pop", price: 7500, type: 'UPGRADE', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Food/Lollipop.png", desc: "+2 Base Tap Strength" },
  { id: 4, name: "Ice Globe", price: 10000, type: 'UPGRADE', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Crystal%20Ball.png", desc: "Passive +5/sec Mining" },
  { id: 10, name: "Ice Crown", price: 100000, type: 'UPGRADE', image: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Crown.png", desc: "Unlocks Ice Skin" },
];