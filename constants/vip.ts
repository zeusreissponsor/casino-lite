
import { VIPTier, VIPPerk } from '../types';

export const VIP_TIERS: VIPTier[] = [
  { name: 'Bronze', xp: '0', icon: 'award', active: true },
  { name: 'Silver', xp: '100', icon: 'award', active: true },
  { name: 'Gold', xp: '500', icon: 'gem', active: true },
  { name: 'Emerald', xp: '1,000', icon: 'zap', current: true, active: true },
  { name: 'Diamond', xp: '5,000', icon: 'crown', active: false },
  { name: 'Javal Elite PRO', xp: '25,000', icon: 'crown', active: false },
];

export const VIP_PERKS: VIPPerk[] = [
  { icon: 'zap', title: '15% Cashback', desc: 'Weekly cashback paid every Monday directly to your wallet.' },
  { icon: 'gem', title: 'High Limits', desc: 'Enjoy 2x higher betting limits on all live dealer tables.' },
  { icon: 'award', title: 'Personal Manager', desc: 'Dedicated VIP support agent available 24/7 for your needs.' }
];
