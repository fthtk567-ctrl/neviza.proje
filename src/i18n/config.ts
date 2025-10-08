import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        products: 'Products',
        about: 'About Us',
        testimonials: 'Testimonials',
        contact: 'Contact'
      },
      hero: {
        title: 'Premium Candy Manufacturing',
        subtitle: 'Quality sweets exported to over 70 countries worldwide',
        cta: 'View Products'
      },
      products: {
        title: 'Our Products',
        subtitle: 'Discover our wide range of delicious candy varieties',
        viewAll: 'View All Products'
      },
      about: {
        title: 'About Us',
        subtitle: 'Leading candy manufacturer since 2014',
        description1: 'We are a leading candy production and export company based in Turkey. With our experienced team and modern production facilities, we manufacture high-quality candies that are loved worldwide.',
        description2: 'Our products are exported to over 70 countries, and we continuously expand our product range to meet the diverse needs of our customers.',
        stats: {
          years: 'Years of Experience',
          countries: 'Export Countries',
          products: 'Product Varieties',
          customers: 'Happy Customers'
        }
      },
      testimonials: {
        title: 'What Our Customers Say',
        subtitle: 'Trusted by businesses worldwide'
      },
      contact: {
        title: 'Get In Touch',
        subtitle: 'Contact us for wholesale inquiries and partnerships',
        form: {
          name: 'Full Name',
          email: 'Email Address',
          phone: 'Phone Number',
          company: 'Company Name',
          message: 'Your Message',
          send: 'Send Message',
          sending: 'Sending...',
          success: 'Thank you! We will get back to you soon.',
          error: 'Something went wrong. Please try again.'
        },
        info: {
          address: 'Address',
          phone: 'Phone',
          email: 'Email',
          hours: 'Working Hours'
        }
      },
      footer: {
        description: 'Premium candy manufacturer and exporter serving global markets with quality products.',
        quickLinks: 'Quick Links',
        followUs: 'Follow Us',
        rights: 'All rights reserved.'
      }
    }
  },
  tr: {
    translation: {
      nav: {
        home: 'Ana Sayfa',
        products: 'Ürünler',
        about: 'Hakkımızda',
        testimonials: 'Referanslar',
        contact: 'İletişim'
      },
      hero: {
        title: 'Premium Şeker Üretimi',
        subtitle: 'Dünya çapında 70\'den fazla ülkeye ihraç edilen kaliteli şekerler',
        cta: 'Ürünleri Görüntüle'
      },
      products: {
        title: 'Ürünlerimiz',
        subtitle: 'Geniş lezzetli şeker çeşitlerimizi keşfedin',
        viewAll: 'Tüm Ürünleri Görüntüle'
      },
      about: {
        title: 'Hakkımızda',
        subtitle: '2014\'ten beri önde gelen şeker üreticisi',
        description1: 'Türkiye merkezli önde gelen bir şeker üretim ve ihracat şirketiyiz. Deneyimli ekibimiz ve modern üretim tesislerimizle, dünya çapında sevilen yüksek kaliteli şekerler üretiyoruz.',
        description2: '70\'den fazla ülkeye ihracat yapıyor ve müşterilerimizin çeşitli ihtiyaçlarını karşılamak için ürün yelpazemizi sürekli genişletiyoruz.',
        stats: {
          years: 'Yıllık Deneyim',
          countries: 'İhracat Ülkesi',
          products: 'Ürün Çeşidi',
          customers: 'Mutlu Müşteri'
        }
      },
      testimonials: {
        title: 'Müşterilerimiz Ne Diyor',
        subtitle: 'Dünya çapında işletmeler tarafından güvenilir'
      },
      contact: {
        title: 'Bize Ulaşın',
        subtitle: 'Toptan satış ve iş ortaklığı için bizimle iletişime geçin',
        form: {
          name: 'Ad Soyad',
          email: 'E-posta Adresi',
          phone: 'Telefon Numarası',
          company: 'Şirket Adı',
          message: 'Mesajınız',
          send: 'Mesaj Gönder',
          sending: 'Gönderiliyor...',
          success: 'Teşekkürler! En kısa sürede size dönüş yapacağız.',
          error: 'Bir şeyler yanlış gitti. Lütfen tekrar deneyin.'
        },
        info: {
          address: 'Adres',
          phone: 'Telefon',
          email: 'E-posta',
          hours: 'Çalışma Saatleri'
        }
      },
      footer: {
        description: 'Kaliteli ürünlerle küresel pazarlara hizmet veren premium şeker üreticisi ve ihracatçısı.',
        quickLinks: 'Hızlı Bağlantılar',
        followUs: 'Bizi Takip Edin',
        rights: 'Tüm hakları saklıdır.'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
