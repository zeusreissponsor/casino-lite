
import { Banner, QuickLink, Promotion } from '../types';

export const BANNERS: Banner[] = [
  {
    id: '1',
    title: 'CASINO ROYALTY',
    subtitle: '100% Match Bonus + 200 Free Spins',
    description: 'Start your journey with a massive boost on your first deposit.',
    buttonText: 'Claim Bonus',
    image: 'https://images.unsplash.com/photo-1596838132731-dd36a18278b9?auto=format&fit=crop&q=80&w=600',
    color: 'from-emerald-900/90 to-emerald-600/30'
  },
  {
    id: '2',
    title: 'ULTIMATE JACKPOT',
    subtitle: 'Mega Fortune Roulette Live Now',
    description: 'Spin the wheel of destiny and win the life-changing prize pools.',
    buttonText: 'Play Now',
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&q=80&w=600',
    color: 'from-purple-900/90 to-purple-600/30'
  },
  {
    id: '3',
    title: 'VIP LOUNGE',
    subtitle: 'Exclusive High-Stakes Poker',
    description: 'Join the elite table. High stakes, high rewards, zero limits.',
    buttonText: 'Join Table',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    color: 'from-amber-900/90 to-amber-600/30'
  }
];

export const QUICK_LINKS: QuickLink[] = [
  { id: '1', title: 'Table Games', subtitle: 'Royal Cards', icon: '👑', color: 'bg-amber-500/20' },
  { id: '2', title: 'Virtual Sports', subtitle: 'Horse Racing', icon: '🏇', color: 'bg-orange-500/20' },
  { id: '3', title: 'Lotteries', subtitle: 'Lucky Draw', icon: '🎫', color: 'bg-green-500/20' },
  { id: '4', title: 'Originals', subtitle: 'Crypto Crash', icon: '💹', color: 'bg-emerald-500/20' },
  { id: '5', title: 'Jackpots', subtitle: 'The 8-Ball', icon: '🎱', color: 'bg-purple-500/20' },
  { id: '6', title: 'Popular', subtitle: 'Trending Now', icon: '🔥', color: 'bg-red-500/20' },
];

export const PROMOTIONS: Promotion[] = [
  { title: 'Welcome Package', value: '$5,000 + 300 FS', color: 'from-emerald-500', icon: '🎁' },
  { title: 'Weekly Reload', value: '50% up to $500', color: 'from-blue-500', icon: '⚡' },
  { title: 'Cashback Monday', value: '15% Guaranteed', color: 'from-orange-500', icon: '💰' },
  { title: 'VIP Exclusive', value: 'Custom Rewards', color: 'from-purple-500', icon: '👑' },
];
