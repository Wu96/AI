export interface Order {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  progress: number;
  statusText: string;
  price: number; // Final price
  client: {
    name: string;
    initials: string;
    deadline: string;
  };
}

export interface CompletedTask {
  id: string;
  title: string;
  company: string;
  deliveryDate: string;
  price: string;
  imageUrl: string;
}

export interface AvailableTask {
  id: string;
  category: string;
  title: string;
  priceRange: string;
  priceValue: number; // Base price for calculation
  client: {
    name: string;
    avatarUrl: string;
    rating: number;
    reviewsCount: number;
  };
  tags: string[];
  isUrgent?: boolean;
}

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  avatarUrl: string;
  rating: number;
  stats: {
    totalIncome: string;
    completedTasks: string;
    onTimeRate: string;
    satisfaction: number;
  };
  featuredWorks: {
    id: string;
    title: string;
    subtitle?: string;
    imageUrl: string;
    size: 'large' | 'small' | 'wide';
  }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'order' | 'payment' | 'system';
  isRead: boolean;
}
