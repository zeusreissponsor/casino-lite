
export interface Game {
  id: string;
  title: string;
  image: string;
  category: string;
  isHot?: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  image: string;
  color: string;
}

export interface QuickLink {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
}

export interface Promotion {
  title: string;
  value: string;
  color: string;
  icon: string;
}

export interface VIPPerk {
  icon: 'zap' | 'gem' | 'award' | 'crown';
  title: string;
  desc: string;
}

export interface VIPTier {
  name: string;
  xp: string;
  icon: 'award' | 'gem' | 'zap' | 'crown';
  active: boolean;
  current?: boolean;
}

export interface ChatMessage {
  id: number;
  user: string;
  text: string;
  time: string;
  level?: number;
  isStaff?: boolean;
}
