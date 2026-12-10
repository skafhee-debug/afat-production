export interface ServiceItem {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  image: string;
  icon:
    | 'sparkles'
    | 'film'
    | 'package'
    | 'building'
    | 'utensils'
    | 'gem'
    | 'hotel'
    | 'dumbbell'
    | 'shopping-bag'
    | 'scissors'
    | 'smartphone'
    | 'calendar'
    | 'compass'
    | 'book-open'
    | 'megaphone';
}

export interface BannerAsset {
  id: string;
  title: string;
  subtitle: string;
  format: '16:9 Widescreen' | '9:16 Vertical Poster' | '1:1 Square Poster';
  aspectClass: string;
  image: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Product Commercials'
  | 'Real Estate'
  | 'Food & Restaurants'
  | 'Luxury Brands'
  | 'AI Videos'
  | 'Social Media'
  | 'Business Advertising';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  orientation: '16:9' | '9:16';
  thumbnail: string;
  /**
   * Add your hosted MP4 or WebM URL here when ready (e.g. "/videos/luxury-perfume-ad.mp4").
   * While empty, the viewer plays an interactive motion preview of your original studio artwork
   * and clearly marks the slot as ready for video upload.
   */
  videoUrl: string;
  durationLabel: string;
  assetStatus: 'Original Campaign Visual' | 'Original Studio Showcase';
  description: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  focus: string;
  image: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

/**
 * ============================================================================
 * CENTRAL CONFIGURATION — AFAT PRODUCTION
 * ============================================================================
 * Official business contact details, brand assets, services, and portfolio.
 */
export const BRAND_ASSETS = {
  // Primary official logo (square black background — untouched original proportions)
  logoPrimary: '/assets/aistudio/file_0000000069d482119ddd0e1579027170_40cc2d07.png',
  // Ultra-wide sunlit textured brand header wall
  logoWallHeader: '/assets/aistudio/file_0000000099748211838a654f308c79be_cff8034c.png',

  // Master Widescreen Promotional Banners (16:9)
  bannerMasterSkyline: '/assets/aistudio/file_0000000048d48211b3666422913d2cdc_1b669ff7.png',
  bannerCreativeConcepts: '/assets/aistudio/file_00000000d64482118601b75cc109b1f6_d07724a4.png',
  bannerFashionLifestyle: '/assets/aistudio/file_00000000b3148211869d4fafe141c51b_1a0acdca.png',
  bannerEveryCategory: '/assets/aistudio/file_00000000e90c8211b9484faa5860b3bc_198a329c.png',
  bannerShowcaseSpace: '/assets/aistudio/file_00000000bd788211a232ccd62118ecdf_f8735063.png',

  // Vertical Promotional Posters (9:16)
  posterPromoVideo: '/assets/aistudio/file_00000000246c8211802c15178657aa45_2c2e9ee9.png',
  posterLuxuryProduct: '/assets/aistudio/file_00000000dc988211a486e222fdd66d80_2fa8511f.png',
  posterStudioShoot: '/assets/aistudio/file_000000001fa0821185afa01660a84a40_090871af.png',
  posterRestaurantCafe: '/assets/aistudio/file_00000000c56082118d2f00444b8f2e47_7e73e7fe.png',
  posterRealEstate: '/assets/aistudio/file_000000007af882118c57cf2f4fcefc71_0e95f5a3.png',

  // Square Promotional Posters (1:1)
  posterRealEstateSquare: '/assets/aistudio/file_00000000d81c8211bc48370ee5739f6b_9cba1898.png',
  posterLuxuryWatch: '/assets/aistudio/file_0000000089a082118915e76eb8428e10_4d9487ea.png',

  // Clean High-Resolution Campaign Visuals (9:16)
  visualPerfumeGold: '/assets/aistudio/file_00000000e0f48211b990e91734a227c2_93e07735.png',
  visualGourmetFood: '/assets/aistudio/file_00000000306c821190e506fa9b211251_50c7bba2.png',
  visualLuxuryBag: '/assets/aistudio/file_00000000dd688211a0fdf441014b5334_c9fe4e68.png',

  // Original Studio Interior & Exterior Photographs (16:9)
  studioEditingSuite: '/assets/aistudio/file_00000000c8f0821186d191ef7c6b9378_d74aeff3.png',
  studioColorBay: '/assets/aistudio/file_000000005c5c821195c1efd9a09e7daa_8af5bda3.png',
  studioBoardroom: '/assets/aistudio/file_000000006e888211866a418e5a60a782_b8f12615.png',
  studioProductionFloor: '/assets/aistudio/file_000000003c6c8211920042331b50ff13_4a18337a.png',
  studioFacadeGlass: '/assets/aistudio/file_0000000075288211a8fb2889d674cf3a_c7887ddb.png',
  studioStorefrontNight: '/assets/aistudio/file_0000000090fc8211a9c34de5ea607e7f_7f7cc3b8.png',
  studioWideStreet: '/assets/aistudio/file_000000001bc88211b3eb72e0514e3828_335f77c9.png',
  studioPowaiLane: '/assets/aistudio/file_000000007b9882119d550500f0e87c3b_f5deafba.png',
} as const;

export const SITE_CONFIG = {
  brandName: 'AFAT PRODUCTION',
  tagline: 'AI. VISION. CREATIVITY.',
  secondaryTagline: 'TURNING IDEAS INTO VISUAL REALITY.',
  heroHeadline: 'WE TURN IDEAS INTO VISUAL REALITY.',
  heroSubtitle:
    'AI-powered creativity. Cinematic storytelling. Professional advertising for modern businesses and brands.',
  category: 'Advertising Agency & AI-Powered Creative Video Production Studio',
  locationShort: 'Powai, Mumbai',
  locationFull: 'Powai, Mumbai, India',
  aboutParagraph:
    'AFAT PRODUCTION is an AI-powered creative video production studio based in Powai, Mumbai. We create impactful advertisements, cinematic videos and visual stories for businesses and brands by combining artificial intelligence, professional editing and creative storytelling.',
  missionStatement:
    'Our mission is to turn business ideas into compelling visual experiences.',

  contact: {
    whatsappNumber: '919867307854',
    whatsappDisplay: '+91 9867307854',
    phoneNumber: '+91 9867307854',
    emailAddress: 'afatprods@gmail.com',
    instagramHandle: '@afat_prods',
    instagramUrl: 'https://www.instagram.com/afat_prods/',
    defaultWhatsAppMessage:
      'Hello AFAT PRODUCTION! I am interested in your creative advertising and video production services. I would like to discuss my project.',
    showreelVideoUrl: '',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Industries', href: '#industries' },
    { label: 'Our Process', href: '#process' },
    { label: 'Contact Us', href: '#contact' },
  ],
};

export function buildWhatsAppUrl(message?: string): string {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const text = (message ?? SITE_CONFIG.contact.defaultWhatsAppMessage).trim();
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const email = SITE_CONFIG.contact.emailAddress.trim();
  if (!subject && !body) {
    return `mailto:${email}`;
  }
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`;
}

export function buildTelUrl(): string {
  const cleaned = SITE_CONFIG.contact.phoneNumber.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export const STUDIO_SHOWCASE_PHOTOS = [
  {
    id: 'editing-suite',
    title: 'Color Grading & Post-Production Suite',
    caption: 'Precision color pipelines, dual-display grading, and mastering audio.',
    image: BRAND_ASSETS.studioEditingSuite,
  },
  {
    id: 'production-floor',
    title: 'Cinema Production Floor',
    caption: 'Controlled studio lighting, cinema camera rigs, and commercial set craft.',
    image: BRAND_ASSETS.studioProductionFloor,
  },
  {
    id: 'creative-boardroom',
    title: 'Creative Direction & Storyboard Room',
    caption: 'Concept architecture, visual scripting, and brand campaign planning.',
    image: BRAND_ASSETS.studioBoardroom,
  },
  {
    id: 'powai-studio',
    title: 'Powai Studio Presence',
    caption: 'Rooted in Powai, Mumbai — crafted for ambitious brands across India.',
    image: BRAND_ASSETS.studioFacadeGlass,
  },
];

export const ORIGINAL_BANNERS: BannerAsset[] = [
  {
    id: 'master-skyline',
    title: 'AFAT PRODUCTION — Studio Master Banner',
    subtitle: 'AI-Powered Video Production & Creative Studio · Powai, Mumbai',
    format: '16:9 Widescreen',
    aspectClass: 'aspect-video',
    image: BRAND_ASSETS.bannerMasterSkyline,
  },
  {
    id: 'creative-concepts',
    title: 'Creative Concepts for Every Business',
    subtitle: 'Restaurants · Luxury Brands · Retail · Hospitality',
    format: '16:9 Widescreen',
    aspectClass: 'aspect-video',
    image: BRAND_ASSETS.bannerCreativeConcepts,
  },
  {
    id: 'luxury-product-poster',
    title: 'Luxury Product Advertising',
    subtitle: 'Cinematic Product Commercials · Brand Storytelling · AI-Powered Visuals',
    format: '9:16 Vertical Poster',
    aspectClass: 'aspect-[9/16]',
    image: BRAND_ASSETS.posterLuxuryProduct,
  },
  {
    id: 'fashion-beauty-lifestyle',
    title: 'Visuals That Make Your Brand Stand Out',
    subtitle: 'Fashion · Beauty · Lifestyle · Events',
    format: '16:9 Widescreen',
    aspectClass: 'aspect-video',
    image: BRAND_ASSETS.bannerFashionLifestyle,
  },
  {
    id: 'real-estate-poster',
    title: 'Real Estate Video Production',
    subtitle: 'Cinematic Property Tours · Luxury Architecture Films · Brand Promotion',
    format: '9:16 Vertical Poster',
    aspectClass: 'aspect-[9/16]',
    image: BRAND_ASSETS.posterRealEstate,
  },
  {
    id: 'every-category-banner',
    title: 'Creative Work for Every Category',
    subtitle: 'Branding · Advertising · Social Media · Campaigns',
    format: '16:9 Widescreen',
    aspectClass: 'aspect-video',
    image: BRAND_ASSETS.bannerEveryCategory,
  },
  {
    id: 'restaurant-cafe-poster',
    title: 'Restaurant & Café Promotional Videos',
    subtitle: 'Cinematic Food Visuals · Creative Concepts · Professional Editing',
    format: '9:16 Vertical Poster',
    aspectClass: 'aspect-[9/16]',
    image: BRAND_ASSETS.posterRestaurantCafe,
  },
  {
    id: 'showcase-space-banner',
    title: 'Designed to Showcase Your Space',
    subtitle: 'Hotels · Cafés · Offices · Real Estate',
    format: '16:9 Widescreen',
    aspectClass: 'aspect-video',
    image: BRAND_ASSETS.bannerShowcaseSpace,
  },
  {
    id: 'promotional-video-poster',
    title: 'Promotional Video Production',
    subtitle: 'Restaurant Ads · Real Estate Ads · Product Commercials · Luxury Brand Ads',
    format: '9:16 Vertical Poster',
    aspectClass: 'aspect-[9/16]',
    image: BRAND_ASSETS.posterPromoVideo,
  },
  {
    id: 'real-estate-square',
    title: 'Premium Real Estate Video Advertising',
    subtitle: 'Property Showcase · Project Promotion · 360° Virtual Tour · Aerial Cinematography',
    format: '1:1 Square Poster',
    aspectClass: 'aspect-square',
    image: BRAND_ASSETS.posterRealEstateSquare,
  },
  {
    id: 'studio-shoot-poster',
    title: 'Studio Commercial Craft',
    subtitle: 'AFAT PRODUCTION · AI. Vision. Creativity.',
    format: '9:16 Vertical Poster',
    aspectClass: 'aspect-[9/16]',
    image: BRAND_ASSETS.posterStudioShoot,
  },
  {
    id: 'luxury-wristwatch-square',
    title: 'Luxury Wristwatch Collection — Timeless Style',
    subtitle: 'High-Contrast Product Commercial Visual Direction',
    format: '1:1 Square Poster',
    aspectClass: 'aspect-square',
    image: BRAND_ASSETS.posterLuxuryWatch,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'ai-video-production',
    title: 'AI Video Production',
    shortTag: 'Next-Gen Visuals',
    description:
      'Cutting-edge AI cinematography blended with human creative direction to produce studio-grade brand films, concept commercials, and impossible-to-shoot scenes.',
    image: BRAND_ASSETS.bannerMasterSkyline,
    icon: 'sparkles',
  },
  {
    id: 'cinematic-advertisements',
    title: 'Cinematic Advertisements',
    shortTag: 'Commercial Direction',
    description:
      'High-impact commercial films engineered with theatrical lighting, atmospheric sound design, and narrative hooks built to elevate brand recall.',
    image: BRAND_ASSETS.studioProductionFloor,
    icon: 'film',
  },
  {
    id: 'product-commercials',
    title: 'Product Commercials',
    shortTag: 'Macro & Studio Craft',
    description:
      'Precision macro visuals, dramatic reflections, and tactile textures that spotlight fragrances, timepieces, tech, and consumer products in museum quality.',
    image: BRAND_ASSETS.visualPerfumeGold,
    icon: 'package',
  },
  {
    id: 'real-estate-video-production',
    title: 'Real Estate Video Production',
    shortTag: 'Architectural Films',
    description:
      'Twilight architectural showcases, luxury property walkthroughs, and aerial storytelling tailored for residential towers, villas, and commercial projects.',
    image: BRAND_ASSETS.posterRealEstateSquare,
    icon: 'building',
  },
  {
    id: 'restaurant-food-advertising',
    title: 'Restaurant & Food Advertising',
    shortTag: 'Culinary Cinema',
    description:
      'Appetite-driven macro plating shots, rising steam, and warm dining ambiance films crafted to bring diners into restaurants, cafés, and cloud kitchens.',
    image: BRAND_ASSETS.visualGourmetFood,
    icon: 'utensils',
  },
  {
    id: 'luxury-brand-advertising',
    title: 'Luxury Brand Advertising',
    shortTag: 'Editorial Prestige',
    description:
      'Bespoke visual worlds for fine jewelry, couture, horology, and luxury labels where every frame communicates exclusivity and heritage.',
    image: BRAND_ASSETS.posterLuxuryWatch,
    icon: 'gem',
  },
  {
    id: 'hotel-resort-promotions',
    title: 'Hotel & Resort Promotions',
    shortTag: 'Hospitality Films',
    description:
      'Immersive destination storytelling showcasing suites, dining lounges, wellness sanctuaries, and architectural elegance for hospitality brands.',
    image: BRAND_ASSETS.bannerShowcaseSpace,
    icon: 'hotel',
  },
  {
    id: 'fitness-wellness-advertising',
    title: 'Fitness & Wellness Advertising',
    shortTag: 'High-Energy Visuals',
    description:
      'Dynamic rhythmic edits, crisp motion pacing, and inspiring lifestyle campaigns for gyms, athletic studios, wellness retreats, and nutrition brands.',
    image: BRAND_ASSETS.bannerEveryCategory,
    icon: 'dumbbell',
  },
  {
    id: 'ecommerce-retail-advertising',
    title: 'E-Commerce & Retail Advertising',
    shortTag: 'Conversion Creative',
    description:
      'Scroll-stopping product showcases and launch campaign ads designed to drive online clicks, catalog engagement, and storefront footfall.',
    image: BRAND_ASSETS.visualLuxuryBag,
    icon: 'shopping-bag',
  },
  {
    id: 'professional-video-editing',
    title: 'Professional Video Editing',
    shortTag: 'Post-Production',
    description:
      'Seamless narrative pacing, film-grade color grading, sound design, and motion graphics executed in our Powai editing suite.',
    image: BRAND_ASSETS.studioEditingSuite,
    icon: 'scissors',
  },
  {
    id: 'instagram-reels-youtube-shorts',
    title: 'Instagram Reels & YouTube Shorts',
    shortTag: '9:16 Vertical Native',
    description:
      'High-retention vertical videos crafted with crisp hooks, kinetic captions, and visual polish specifically engineered for modern social feeds.',
    image: BRAND_ASSETS.posterStudioShoot,
    icon: 'smartphone',
  },
  {
    id: 'event-business-promotions',
    title: 'Event & Business Promotions',
    shortTag: 'Launches & Highlights',
    description:
      'Energetic promo teasers, corporate event films, and grand opening campaigns that capture the atmosphere and prestige of every occasion.',
    image: BRAND_ASSETS.bannerFashionLifestyle,
    icon: 'calendar',
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    shortTag: 'Visual Strategy',
    description:
      'End-to-end visual identity, mood boards, art direction, and campaign aesthetics that keep your brand unmistakably coherent across platforms.',
    image: BRAND_ASSETS.studioBoardroom,
    icon: 'compass',
  },
  {
    id: 'digital-storytelling',
    title: 'Digital Storytelling',
    shortTag: 'Narrative Campaigns',
    description:
      'Emotion-led brand documentaries, founder stories, and multi-episode digital narratives designed to build lasting audience trust.',
    image: BRAND_ASSETS.studioColorBay,
    icon: 'book-open',
  },
  {
    id: 'brand-promotion',
    title: 'Brand Promotion',
    shortTag: 'Full-Funnel Visibility',
    description:
      'Cohesive multi-format promotional campaigns combining widescreen ads, vertical reels, and striking visual posters for complete market presence.',
    image: BRAND_ASSETS.bannerCreativeConcepts,
    icon: 'megaphone',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Product Commercials',
  'Real Estate',
  'Food & Restaurants',
  'Luxury Brands',
  'AI Videos',
  'Social Media',
  'Business Advertising',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-luxury-fragrance',
    title: 'Amber Eau de Parfum — Commercial Visual',
    category: 'Product Commercials',
    orientation: '9:16',
    thumbnail: BRAND_ASSETS.visualPerfumeGold,
    videoUrl: '',
    durationLabel: '9:16 Vertical · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Atmospheric macro fragrance visual with black-gold marble reflections, luminous halo rim light, and swirling botanical mist.',
  },
  {
    id: 'pf-master-agency-reel',
    title: 'AFAT PRODUCTION — Multi-Industry Showreel',
    category: 'AI Videos',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.bannerMasterSkyline,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Studio Showcase',
    description:
      'Flagship agency visual spanning real estate, culinary, luxury product commercials, hospitality, and AI-powered creative production.',
  },
  {
    id: 'pf-gourmet-culinary',
    title: 'Fine Dining Signature Dish — Culinary Film',
    category: 'Food & Restaurants',
    orientation: '9:16',
    thumbnail: BRAND_ASSETS.visualGourmetFood,
    videoUrl: '',
    durationLabel: '9:16 Vertical · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Warm candlelit fine dining cinematography capturing rising steam, sear textures, and plated culinary craft for upscale restaurants.',
  },
  {
    id: 'pf-real-estate-villa',
    title: 'Twilight Architectural Villa — Property Film',
    category: 'Real Estate',
    orientation: '9:16',
    thumbnail: BRAND_ASSETS.posterRealEstate,
    videoUrl: '',
    durationLabel: '9:16 Vertical · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Luxury modern glass residence & infinity pool showcased at blue hour for high-value real estate campaigns in Mumbai.',
  },
  {
    id: 'pf-luxury-chronograph',
    title: 'Timeless Gold Chronograph — Luxury Spot',
    category: 'Luxury Brands',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.posterLuxuryWatch,
    videoUrl: '',
    durationLabel: '16:9 / 1:1 · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Precision metallic reflections and obsidian stone staging designed for luxury watchmaking and fine accessories.',
  },
  {
    id: 'pf-fashion-beauty-events',
    title: 'Fashion, Beauty & Lifestyle Campaign',
    category: 'Social Media',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.bannerFashionLifestyle,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Editorial multi-frame lifestyle visual engineered to make fashion, beauty, café, and event brands stand out across digital feeds.',
  },
  {
    id: 'pf-couture-accessories',
    title: 'Atelier Leather & Fine Jewelry Showcase',
    category: 'Luxury Brands',
    orientation: '9:16',
    thumbnail: BRAND_ASSETS.visualLuxuryBag,
    videoUrl: '',
    durationLabel: '9:16 Vertical · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Warm sunlight shadows, travertine pedestals, and rich crimson velvet tones for luxury retail and e-commerce commercials.',
  },
  {
    id: 'pf-spaces-hospitality',
    title: 'Hotels, Cafés, Offices & Real Estate',
    category: 'Real Estate',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.bannerShowcaseSpace,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Architectural & interior spatial storytelling with cinema cameras and aerial cinematography to showcase premium spaces.',
  },
  {
    id: 'pf-business-every-category',
    title: 'Multi-Category Commercial Suite',
    category: 'Business Advertising',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.bannerEveryCategory,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Studio Showcase',
    description:
      'End-to-end commercial advertising concepts spanning e-commerce, restaurants, real estate, luxury products, and lifestyle campaigns.',
  },
  {
    id: 'pf-studio-reel-vertical',
    title: 'Behind the Lens — Luxury Product Shoot',
    category: 'Social Media',
    orientation: '9:16',
    thumbnail: BRAND_ASSETS.posterStudioShoot,
    videoUrl: '',
    durationLabel: '9:16 Vertical · Video Slot Ready',
    assetStatus: 'Original Studio Showcase',
    description:
      'Vertical studio reel framing controlled softbox lighting, crimson edge accents, and cinema camera monitoring on set.',
  },
  {
    id: 'pf-business-concepts',
    title: 'Hospitality & Retail Brand Film',
    category: 'Business Advertising',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.bannerCreativeConcepts,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Campaign Visual',
    description:
      'Bespoke visual concepts uniting fine dining ambiance and luxury retail presentation for modern commercial businesses.',
  },
  {
    id: 'pf-post-production-ai',
    title: 'AI Filmmaking & Color Grading Pipeline',
    category: 'AI Videos',
    orientation: '16:9',
    thumbnail: BRAND_ASSETS.studioColorBay,
    videoUrl: '',
    durationLabel: '16:9 Widescreen · Video Slot Ready',
    assetStatus: 'Original Studio Showcase',
    description:
      'Inside the AFAT PRODUCTION Powai workstation combining AI visual synthesis, multi-track cinema editing, and precision color grading.',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'ind-real-estate',
    name: 'Real Estate',
    focus: 'Luxury property tours, architectural reveals & developer launches',
    image: BRAND_ASSETS.posterRealEstateSquare,
  },
  {
    id: 'ind-restaurants',
    name: 'Restaurants',
    focus: 'Sensory food commercials, chef stories & fine dining reels',
    image: BRAND_ASSETS.visualGourmetFood,
  },
  {
    id: 'ind-hotels',
    name: 'Hotels',
    focus: 'Suite showcases, destination ambiance & resort brand films',
    image: BRAND_ASSETS.bannerShowcaseSpace,
  },
  {
    id: 'ind-automobile',
    name: 'Automobile',
    focus: 'Sculptural lighting, showroom reveals & dynamic motion commercials',
    image: BRAND_ASSETS.bannerMasterSkyline,
  },
  {
    id: 'ind-luxury-brands',
    name: 'Luxury Brands',
    focus: 'High-contrast fragrance, horology, couture & fine jewelry ads',
    image: BRAND_ASSETS.posterLuxuryWatch,
  },
  {
    id: 'ind-ecommerce',
    name: 'E-Commerce',
    focus: 'High-converting product videos & scroll-stopping catalog ads',
    image: BRAND_ASSETS.visualPerfumeGold,
  },
  {
    id: 'ind-retail-shops',
    name: 'Retail Shops',
    focus: 'Boutique walkthroughs, seasonal collections & storefront promotions',
    image: BRAND_ASSETS.visualLuxuryBag,
  },
  {
    id: 'ind-fitness',
    name: 'Fitness',
    focus: 'Kinetic gym promos, athletic brand energy & wellness storytelling',
    image: BRAND_ASSETS.bannerEveryCategory,
  },
  {
    id: 'ind-startups',
    name: 'Startups',
    focus: 'Launch films, product explainers & investor-grade brand narratives',
    image: BRAND_ASSETS.studioBoardroom,
  },
  {
    id: 'ind-corporate',
    name: 'Corporate Businesses',
    focus: 'Executive brand films, office showcases & corporate communication',
    image: BRAND_ASSETS.studioFacadeGlass,
  },
  {
    id: 'ind-local-businesses',
    name: 'Local Businesses',
    focus: 'Targeted Mumbai & Powai promotional ads crafted for real local growth',
    image: BRAND_ASSETS.studioStorefrontNight,
  },
];

export const PRODUCTION_PROCESS: ProcessStage[] = [
  {
    step: '01',
    title: 'Client Consultation',
    summary:
      'We align on your brand positioning, campaign goals, target audience, platform deliverables, and commercial timeline.',
    deliverable: 'Creative Brief & Campaign Scope',
  },
  {
    step: '02',
    title: 'Creative Concept',
    summary:
      'Our creative direction team crafts distinctive visual angles, mood boards, lighting references, and hook structures tailored to your category.',
    deliverable: 'Visual Treatment & Art Direction',
  },
  {
    step: '03',
    title: 'Script & Storyboard',
    summary:
      'Every scene, camera movement, dialogue beat, and transition is mapped frame-by-frame so you know the vision before production begins.',
    deliverable: 'Shot-by-Shot Storyboard & Script',
  },
  {
    step: '04',
    title: 'AI Video Production',
    summary:
      'We fuse AI-powered visual generation with cinematic composition and studio aesthetics to bring ambitious scenes to life with speed and precision.',
    deliverable: 'High-Resolution Visual Sequences',
  },
  {
    step: '05',
    title: 'Professional Editing',
    summary:
      'Rhythmic assembly, theatrical color grading, bespoke motion typography, and crisp sound design transform raw footage into a polished film.',
    deliverable: 'Graded Master & Review Cut',
  },
  {
    step: '06',
    title: 'Final Delivery',
    summary:
      'Optimized multi-aspect exports in 16:9 widescreen and 9:16 vertical formats, ready for cinema screens, digital ads, Instagram, and YouTube.',
    deliverable: 'Platform-Ready Master Files',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'AI-Powered Creative Solutions',
    description:
      'Modern AI production pipelines guided by experienced creative direction unlock cinematic concepts without traditional production bottlenecks.',
  },
  {
    number: '02',
    title: 'Cinematic Visual Storytelling',
    description:
      'Every frame is composed with intentional lighting, depth, camera movement, and narrative pacing that commands attention.',
  },
  {
    number: '03',
    title: 'Customized Business Advertisements',
    description:
      'Zero generic templates—each commercial is crafted around your specific product, space, customer profile, and commercial objective.',
  },
  {
    number: '04',
    title: 'Professional Video Editing',
    description:
      'Dedicated studio post-production covering precision cuts, color grading, sound design, and refined typographic motion graphics.',
  },
  {
    number: '05',
    title: 'Modern Creative Direction',
    description:
      'International luxury visual standards rooted in Mumbai, elevating how brands present themselves across digital and commercial channels.',
  },
  {
    number: '06',
    title: 'Content Designed for Digital Platforms',
    description:
      'Purpose-built deliverables across 16:9 widescreen, 1:1 square, and 9:16 vertical reels engineered for high retention and clarity.',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000+ / Custom Campaign',
  'Let’s Discuss Based on Scope',
];
