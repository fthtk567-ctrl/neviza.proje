export interface Product {
  id: string;
  categoryId: string;
  nameEn: string;
  nameTr: string;
  descriptionEn: string;
  descriptionTr: string;
  imageUrl: string;
  orderIndex: number;
  bgColor?: string;
}

export interface Category {
  id: string;
  nameEn: string;
  nameTr: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  messageEn: string;
  messageTr: string;
  rating: number;
  isActive: boolean;
}

export type Language = 'en' | 'tr' | 'ru' | 'ar' | 'de';
