
export type ResourceCategory = 'Mockups' | 'Templates' | 'Icons' | 'Illustrations' | 'Fonts' | 'AI Tools' | 'Engagement Services';

export interface ProductPackage {
  label: string;
  price: number;
}

export interface Resource {
  id: string;
  title: string;
  category: ResourceCategory;
  price: number;
  originalPrice?: number;
  sku?: string;
  thumbnail: string;
  description: string;
  detailedDescription?: string;
  features?: string[];
  warranty?: string;
  rating: number;
  downloads: number;
  packages?: ProductPackage[];
  status?: 'Còn hàng' | 'Hết hàng';
  soldCount?: number;  // For displaying sold count
  categoryTag?: string;  // For category badge on card
  badge?: string;  // For product badges like "PREMIUM", "PRO", "HOT DEAL"
  duration?: string;  // For duration labels like "1 THÁNG", "1 NGÀY"
}

export interface SuggestionItem {
  id: string;
  label: string;
  icon: string;
  gradient: string;
  border?: string;
}

export interface TrendingInsight {
  title: string;
  summary: string;
  sources: { title: string; uri: string }[];
}

export interface AIEditResponse {
  imageUrl: string;
  text?: string;
}

export interface LoyaltyTier {
  name: string;
  minPoints: number;
  discount: number;
  color: string;
  benefits: string[];
}

export interface PointHistory {
  id: string;
  action: string;
  points: number;
  date: string;
}
