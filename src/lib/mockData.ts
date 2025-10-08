import { Category, Product, Testimonial } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    nameEn: 'Soft Candy',
    nameTr: 'Yumuşak Şeker',
    slug: 'soft-candy'
  },
  {
    id: '2',
    nameEn: 'Eclairs',
    nameTr: 'Ekler',
    slug: 'eclairs'
  },
  {
    id: '3',
    nameEn: 'Gummy Candy',
    nameTr: 'Sakızlı Şeker',
    slug: 'gummy-candy'
  },
  {
    id: '4',
    nameEn: 'Toffee',
    nameTr: 'Şekerleme',
    slug: 'toffee'
  }
];

export const products: Product[] = [
  {
    id: '1',
    categoryId: '1',
    nameEn: 'Soft Candy',
    nameTr: 'Soft Candy',
    descriptionEn: 'Delicious assortment of soft candies',
    descriptionTr: 'Lezzetli yumuşak şeker karışımı',
    imageUrl: 'https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 1,
    bgColor: '#FFD6E0'
  },
  {
    id: '2',
    categoryId: '2',
    nameEn: 'Eclairs',
    nameTr: 'Eclairs',
    descriptionEn: 'Rich chocolate eclairs',
    descriptionTr: 'Zengin çikolatalı ekler',
    imageUrl: 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 1,
    bgColor: '#F5DEB3'
  },
  {
    id: '3',
    categoryId: '3',
    nameEn: 'Gummy Candy',
    nameTr: 'Gummy Candy',
    descriptionEn: 'Colorful fruit gummy bears',
    descriptionTr: 'Renkli meyveli sakızlı şekerler',
    imageUrl: 'https://images.pexels.com/photos/3080405/pexels-photo-3080405.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 1,
    bgColor: '#B0E0E6'
  },
  {
    id: '4',
    categoryId: '4',
    nameEn: 'Caramel Toffee',
    nameTr: 'Karamelli Toffee',
    descriptionEn: 'Classic caramel toffee',
    descriptionTr: 'Klasik karamelli toffee',
    imageUrl: 'https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 2,
    bgColor: '#FFDAB9'
  },
  {
    id: '5',
    categoryId: '1',
    nameEn: 'Berry Candy',
    nameTr: 'Böğürtlenli Şeker',
    descriptionEn: 'Natural berry soft candies',
    descriptionTr: 'Doğal böğürtlenli şeker',
    imageUrl: 'https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 2,
    bgColor: '#E6E6FA'
  },
  {
    id: '6',
    categoryId: '3',
    nameEn: 'Cola Gummy',
    nameTr: 'Kola Şeker',
    descriptionEn: 'Cola-flavored gummy',
    descriptionTr: 'Kola aromalı şeker',
    imageUrl: 'https://images.pexels.com/photos/3080405/pexels-photo-3080405.jpeg?auto=compress&cs=tinysrgb&w=800',
    orderIndex: 2,
    bgColor: '#F0E68C'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'John Anderson',
    company: 'Sweet Market Ltd',
    messageEn: 'Excellent quality products and reliable delivery. We have been working together for 3 years.',
    messageTr: 'Mükemmel kaliteli ürünler ve güvenilir teslimat. 3 yıldır birlikte çalışıyoruz.',
    rating: 5,
    isActive: true
  },
  {
    id: '2',
    name: 'Maria Petrova',
    company: 'Euro Candy Import',
    messageEn: 'Best candy supplier in the region. Great variety and competitive prices.',
    messageTr: 'Bölgedeki en iyi şeker tedarikçisi. Harika çeşitlilik ve rekabetçi fiyatlar.',
    rating: 5,
    isActive: true
  },
  {
    id: '3',
    name: 'Ahmed Hassan',
    company: 'Middle East Distributors',
    messageEn: 'Professional team and high quality standards. Highly recommended!',
    messageTr: 'Profesyonel ekip ve yüksek kalite standartları. Şiddetle tavsiye ederim!',
    rating: 5,
    isActive: true
  }
];
