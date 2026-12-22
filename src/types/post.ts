export type LanguageEdition = 'en' | 'bilingual';

export type PreviewMode = 'artwork' | 'mobile' | 'compare';

export interface PostConfig {
  edition: LanguageEdition;
  wishingLine: string;
  scriptLine: string;
  arabicLine: string;
  badgeTop: string;
  badgeRibbon: string;
  badgeYear: string;
  showSantaHat: boolean;
  showBadge: boolean;
  extraSnow: boolean;
}

export const DEFAULT_POST_CONFIG: PostConfig = {
  edition: 'en',
  wishingLine: 'Wishing you',
  scriptLine: 'happy holidays',
  arabicLine: 'موسم أعياد سعيد من جارة',
  badgeTop: 'AI-POWERED',
  badgeRibbon: 'SMART STORES',
  badgeYear: '2026',
  showSantaHat: true,
  showBadge: true,
  extraSnow: false,
};

export const BRAND_SWATCHES = [
  { name: 'Electric Blue', hex: '#006BFF', role: 'Primary accent & greeting gradient' },
  { name: 'Royal Violet', hex: '#5B4CF5', role: 'Logo bag & festive script blend' },
  { name: 'Midnight Indigo', hex: '#1E1B4B', role: 'Wordmark, badge core & depth' },
  { name: 'Deep Navy', hex: '#0B1A2B', role: 'High-contrast mobile body line' },
  { name: 'Frost Mist', hex: '#E3EEF7', role: 'Winter sky backdrop gradient' },
] as const;

export const CAPTION_VARIANTS: Record<
  LanguageEdition,
  {
    label: string;
    caption: string;
    hashtags: string;
  }
> = {
  en: {
    label: 'English',
    caption:
      'Merry Christmas from all of us at JARA! Wishing our merchants, partners, and every growing brand joyful holidays and a brighter year ahead filled with smarter shopping experiences.',
    hashtags:
      '#JARA #JARACommerce #MerryChristmas #HappyHolidays #AIShopping #EcommercePlatform #SmartStorefront #OnlineBusiness #GCCBusiness #HolidaySeason',
  },
  bilingual: {
    label: 'English + Arabic',
    caption:
      'Merry Christmas and happy holidays from all of us at JARA! Wishing our merchants, partners, and shoppers warmth, joy, and a successful new year ahead.\n\nأطيب التمنيات من فريق جارة بموسم أعياد سعيد وعام جديد مليء بالنجاح والنمو لمتاجركم.',
    hashtags:
      '#JARA #جارة #MerryChristmas #HappyHolidays #JARACommerce #AIShopping #تجارة_إلكترونية #GCCBusiness #SmartStorefront #موسم_الأعياد',
  },
};

export const ASSET_PATHS = {
  background: '/src/assets/images/jara_xmas_scene_1797956903882.jpg',
  logo: '/brand/jara_logo_light.png',
  script: '/brand/jara_merry_script.png',
  reference: '/assets/aistudio/30559a4c1f1f9359b9b909f10644f0c6_1__2__3afb6fa2.png',
} as const;
