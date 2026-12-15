export type Locale = 'en' | 'ar';

export type ModalKind =
  | null
  | { type: 'signup'; plan?: string; source?: string }
  | { type: 'login' }
  | { type: 'contact'; subject?: string }
  | { type: 'compare' }
  | { type: 'info'; title: string; category: string; body: string[] };

export interface StoreCategoryShowcase {
  id: string;
  label: string;
  shortCategory: string;
  templateCount: number;
  templateThumb: string;
  storeName: string;
  domain: string;
  headline: string;
  subcopy: string;
  image: string;
  featuredProduct: string;
  price: string;
  aiPrompt: string;
  aiSummary: string;
  palette: [string, string, string];
}

export type FeatureCategory = 'all' | 'storefront' | 'operations' | 'growth';

export interface PlatformFeature {
  number: string;
  title: string;
  description: string;
  category: Exclude<FeatureCategory, 'all'>;
  categoryLabel: string;
}

export interface AiCapabilityDemo {
  id: string;
  title: string;
  shopperQuery: string;
  assistantReply: string;
  matchedItems: {
    name: string;
    detail: string;
    price: string;
    image: string;
  }[];
}

export interface PricingPlan {
  id: string;
  name: string;
  label: string;
  monthlyPrice: string;
  yearlyPrice: string;
  billingNote: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface SiteContent {
  topBar: {
    announcement: string;
    cta: string;
  };
  nav: {
    links: { label: string; href: string }[];
    login: string;
    getStarted: string;
    languageLabel: string;
    englishOption: string;
    arabicOption: string;
    option1Label: string;
    option2Label: string;
    option3Label: string;
    option4Label: string;
  };
  hero: {
    topLabel: string;
    headlineStart: string;
    headlineHighlight: string;
    subtitle1: string;
    subtitle2: string;
    primaryCta: string;
    secondaryCta: string;
    supportingItems: string[];
    trustHeading: string;
    trustPillars: { label: string; detail: string }[];
  };
  solutions: {
    heading: string;
    description: string;
    smartStorefrontLabel: string;
    shopperDiscoveryLabel: string;
    segments: {
      id: string;
      title: string;
      description: string;
      cta: string;
      planHint: string;
    }[];
  };
  about: {
    heading: string;
    paragraph1: string;
    paragraph2: string;
    highlights: string[];
    cta: string;
    overlaySubtitle: string;
    overlayTitle: string;
    overlayStatus: string;
  };
  features: {
    heading: string;
    description: string;
    tabs: { id: FeatureCategory; label: string }[];
    workspaceModuleLabel: string;
    activeLabel: string;
    chip1: string;
    chip2: string;
    platformTag: string;
    exploreAll: string;
    items: PlatformFeature[];
  };
  aiSection: {
    topLabel: string;
    heading: string;
    description: string;
    cta: string;
    insightBadge: string;
    answerHeading: string;
    demos: AiCapabilityDemo[];
  };
  designs: {
    heading: string;
    description: string;
    exploreBtn: string;
    buildBtn: string;
    showcases: StoreCategoryShowcase[];
  };
  ecosystem: {
    heading: string;
    description: string;
    cta: string;
    modalTitle: string;
    modalCategory: string;
    modalBody: string[];
    categories: {
      id: string;
      title: string;
      summary: string;
      items: string[];
    }[];
  };
  howItWorks: {
    accentTitle: string;
    heading: string;
    description: string;
    cta: string;
    steps: {
      step: string;
      title: string;
      description: string;
    }[];
  };
  dashboard: {
    heading: string;
    description: string;
    cta: string;
    modulesTitle: string;
    previewTag: string;
    tabs: {
      id: string;
      label: string;
      headline: string;
      metrics: { label: string; value: string; note: string }[];
      rows: { col1: string; col2: string; col3: string; status: string }[];
    }[];
  };
  whyJara: {
    heading: string;
    description: string;
    benefits: { title: string; description: string }[];
  };
  pricing: {
    topLabel: string;
    heading: string;
    description: string;
    monthlyLabel: string;
    yearlyLabel: string;
    footerText: string;
    compareBtn: string;
    plans: PricingPlan[];
  };
  testimonials: {
    heading: string;
    description: string;
    note: string;
    items: { quote: string; author: string; role: string }[];
  };
  faq: {
    heading: string;
    description: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    topLabel: string;
    heading: string;
    description: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  footer: {
    tagline: string;
    description: string;
    newsletterHeading: string;
    newsletterDescription: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterError: string;
    newsletterSuccess: string;
    copyright: string;
    bottomTagline: string;
    columns: {
      heading: string;
      links: {
        label: string;
        target?: string;
        modalTitle?: string;
        contact?: boolean;
      }[];
    }[];
    infoCategory: string;
    infoBodyPrefix: string;
    infoBodySuffix: string;
  };
  modals: {
    closeLabel: string;
    signupEyebrow: string;
    signupTitle: string;
    selectedPlanLabel: string;
    storeNameLabel: string;
    storeNamePlaceholder: string;
    storePreviewLabel: string;
    categoryLabel: string;
    planLabel: string;
    businessEmailLabel: string;
    businessEmailPlaceholder: string;
    createFreeStoreBtn: string;
    signupErrName: string;
    signupErrEmail: string;
    signupSuccess: (plan: string, slug: string, email: string) => string;
    doneBtn: string;
    loginEyebrow: string;
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    loginBtn: string;
    newToJara: string;
    loginErrEmail: string;
    loginErrPass: string;
    loginSuccess: (email: string) => string;
    contactEyebrow: string;
    contactDefaultTitle: string;
    contactSubtitle: string;
    workEmailLabel: string;
    workEmailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendMessageBtn: string;
    contactErrEmail: string;
    contactErrMessage: string;
    contactSuccess: (email: string) => string;
    compareTitle: string;
    compareSubtitle: string;
    capabilityHeader: string;
    askTeamBtn: string;
    startFreeBtn: string;
    compareRows: { feature: string; values: string[] }[];
    contactSupportBtn: string;
    closeBtn: string;
  };
  outsetaUi: {
    headerQuickBadge: string;
    heroLeftNote: string;
    heroRightNote: string;
    builtOnJara: string;
    templatesLabel: string;
    builtOnLabel: string;
    ecosystemViewAll: string;
    playgroundCallout: string;
    appearanceLabel: string;
    lightLabel: string;
    darkLabel: string;
    storeStyleLabel: string;
    segmentLabel: string;
    brandColorLabel: string;
    cornerRadiusLabel: string;
    sharpLabel: string;
    roundedLabel: string;
    bentoEyebrow: string;
    bentoChecklist: string[];
    bentoCrmTitle: string;
    bentoCrmDesc: string;
    bentoCrmRows: { name: string; badge: string }[];
    bentoMarketingTitle: string;
    bentoMarketingDesc: string;
    bentoMarketingRows: { title: string; subtitle: string; badge: string }[];
    bentoSupportTitle: string;
    bentoSupportDesc: string;
    bentoSupportUser: string;
    bentoSupportReply: string;
    bentoSupportClose: string;
    bentoFlowTitle: string;
    bentoFlowDesc: string;
    bentoFlowNodes: [string, string, string];
    bentoReportsTitle: string;
    bentoReportsDesc: string;
    bentoReportsLabel: string;
    bentoReportsValue: string;
    beforeLabel: string;
    afterLabel: string;
    beforeItems: string[];
    afterItems: string[];
    footerBadges: [string, string, string];
  };
}

export const EN_CONTENT: SiteContent = {
  topBar: {
    announcement: 'JARA Commerce: A smarter AI shopping experience for your customers',
    cta: 'Start Your Free Store',
  },
  nav: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Features', href: '#features' },
      { label: 'Integrations', href: '#integrations' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Resources', href: '#faq' },
      { label: 'About Us', href: '#about' },
      { label: 'Contact Us', href: '#contact' },
    ],
    login: 'Log In',
    getStarted: 'Get Started Free',
    languageLabel: 'English',
    englishOption: 'English',
    arabicOption: 'العربية',
    option1Label: 'Option 1',
    option2Label: 'Option 2',
    option3Label: 'Option 3',
    option4Label: 'Option 4',
  },
  hero: {
    topLabel: 'THE FUTURE OF AI-POWERED E-COMMERCE',
    headlineStart: 'Build Your Online Store. Let AI Do the',
    headlineHighlight: 'Smarter Work.',
    subtitle1:
      'Create, manage, and grow your online business with an intelligent shopping platform designed to simplify every step of e-commerce.',
    subtitle2:
      'From building your storefront to managing products, payments, orders, and customer experiences, JARA brings everything together in one powerful platform.',
    primaryCta: 'Start Your Free Store',
    secondaryCta: 'Explore Features',
    supportingItems: [
      'No coding required',
      'Easy setup',
      'Smarter shopping experiences',
    ],
    trustHeading: 'Everything You Need to Grow Your Online Business',
    trustPillars: [
      { label: 'AI-Powered', detail: 'Shopping Experience' },
      { label: 'All-in-One', detail: 'E-commerce Platform' },
      { label: '24/7', detail: 'Store Accessibility' },
      { label: 'One Dashboard', detail: 'Complete Store Management' },
    ],
  },
  solutions: {
    heading: 'One Platform. Endless Business Possibilities.',
    description:
      "Whether you're launching your first idea or managing an established business, JARA provides the tools to build, manage, and scale your online store.",
    smartStorefrontLabel: 'Smart Storefront',
    shopperDiscoveryLabel: 'Shopper Discovery',
    segments: [
      {
        id: 'startups',
        title: 'Startups & Entrepreneurs',
        description:
          'Turn your business idea into an online store with easy setup and smart tools.',
        cta: 'Start Your Journey',
        planHint: 'Free',
      },
      {
        id: 'retail',
        title: 'Retail & Physical Stores',
        description:
          'Bring your physical business online and manage your sales from one platform.',
        cta: 'Go Digital',
        planHint: 'Starter',
      },
      {
        id: 'owners',
        title: 'Online Store Owners',
        description:
          'Simplify everyday operations, manage orders, and create better shopping experiences.',
        cta: 'Grow Your Store',
        planHint: 'Growth',
      },
      {
        id: 'enterprises',
        title: 'Growing Enterprises',
        description:
          'Access advanced tools, integrations, and scalable solutions for expanding businesses.',
        cta: 'Explore Business Solutions',
        planHint: 'Enterprise',
      },
    ],
  },
  about: {
    heading: 'A Smarter Way to Build and Grow Your Online Business',
    paragraph1:
      "JARA brings the essential tools of modern e-commerce into one intelligent platform. Build your storefront, organize your products, manage orders, connect payment and delivery services, and improve your customers' shopping experience.",
    paragraph2:
      'Our mission is to make online business simpler, smarter, and more accessible for everyone.',
    highlights: [
      'Simple Store Creation',
      'Intelligent Shopping Experience',
      'Centralized Business Management',
      'Scalable E-commerce Solutions',
    ],
    cta: 'Discover JARA',
    overlaySubtitle: 'Centralized Management',
    overlayTitle: 'Storefront · Catalog · Orders · Payments',
    overlayStatus: '24/7 Active',
  },
  features: {
    heading: 'Powerful E-commerce Tools. All in One Place.',
    description:
      'Manage every part of your online business with connected tools designed to save time, simplify operations, and support growth.',
    tabs: [
      { id: 'all', label: 'All 12 Tools' },
      { id: 'storefront', label: 'Storefront & AI' },
      { id: 'operations', label: 'Operations' },
      { id: 'growth', label: 'Growth & Insights' },
    ],
    workspaceModuleLabel: 'Workspace Module',
    activeLabel: 'Active',
    chip1: 'Store Sync',
    chip2: 'Auto Flow',
    platformTag: 'JARA Platform',
    exploreAll: 'Explore All Features',
    items: [
      {
        number: '01',
        title: 'AI-Powered Shopping Experience',
        description:
          'Create smarter customer journeys with AI-powered shopping assistance and intelligent product discovery.',
        category: 'storefront',
        categoryLabel: 'Storefront & AI',
      },
      {
        number: '02',
        title: 'Online Store Builder',
        description:
          'Build a professional storefront using customizable designs without technical or coding knowledge.',
        category: 'storefront',
        categoryLabel: 'Storefront & AI',
      },
      {
        number: '03',
        title: 'Product Management',
        description:
          'Add products, manage categories, organize inventory, and control your product catalog from one dashboard.',
        category: 'operations',
        categoryLabel: 'Operations',
      },
      {
        number: '04',
        title: 'Order Management',
        description:
          'Track incoming orders, manage fulfillment, update order statuses, and organize your sales operations.',
        category: 'operations',
        categoryLabel: 'Operations',
      },
      {
        number: '05',
        title: 'Payment Solutions',
        description:
          'Connect payment methods and provide customers with convenient and secure checkout experiences.',
        category: 'operations',
        categoryLabel: 'Operations',
      },
      {
        number: '06',
        title: 'Shipping & Delivery',
        description:
          'Connect delivery services, manage shipping options, and simplify order fulfillment.',
        category: 'operations',
        categoryLabel: 'Operations',
      },
      {
        number: '07',
        title: 'Marketing & Promotions',
        description:
          'Create discount campaigns, promotional offers, and marketing strategies to attract more customers.',
        category: 'growth',
        categoryLabel: 'Growth & Insights',
      },
      {
        number: '08',
        title: 'Customer Management',
        description:
          'Manage customer information, understand shopping activity, and build stronger customer relationships.',
        category: 'growth',
        categoryLabel: 'Growth & Insights',
      },
      {
        number: '09',
        title: 'Analytics & Reports',
        description:
          'Monitor store performance, track sales, and make informed business decisions using store insights.',
        category: 'growth',
        categoryLabel: 'Growth & Insights',
      },
      {
        number: '10',
        title: 'POS Integration',
        description:
          'Connect online and physical sales operations through point-of-sale capabilities.',
        category: 'operations',
        categoryLabel: 'Operations',
      },
      {
        number: '11',
        title: 'Domain Connection',
        description:
          'Connect your own business domain and establish a professional online identity.',
        category: 'storefront',
        categoryLabel: 'Storefront & AI',
      },
      {
        number: '12',
        title: 'Mobile-Friendly Storefront',
        description:
          'Give customers a smooth shopping experience across smartphones, tablets, and desktop devices.',
        category: 'storefront',
        categoryLabel: 'Storefront & AI',
      },
    ],
  },
  aiSection: {
    topLabel: 'POWERED BY ARTIFICIAL INTELLIGENCE',
    heading: 'Make Every Shopping Experience Smarter.',
    description:
      'Bring intelligence into your online store with AI-powered shopping experiences that help customers discover products and make confident purchasing decisions.',
    cta: 'Discover AI Shopping',
    insightBadge: 'JARA AI Insight',
    answerHeading: '1. Intelligent Answer',
    demos: [
      {
        id: 'discovery',
        title: 'Intelligent Product Discovery',
        shopperQuery: 'Looking for an autumn capsule outfit in natural linen and leather',
        assistantReply:
          'Found 2 matching pieces from your catalog with matching neutral textures and in-stock sizing.',
        matchedItems: [
          {
            name: 'Tailored Belgian Linen Coat',
            detail: 'Oatmeal · S, M, L available',
            price: '$245.00',
            image: '/src/assets/images/jara_cat_fashion_1797256385174.jpg',
          },
          {
            name: 'Brushed 18k Signet & Leather Watch',
            detail: 'Warm Gold · Gift Box Included',
            price: '$390.00',
            image: '/src/assets/images/jara_cat_jewelry_1797256385890.jpg',
          },
        ],
      },
      {
        id: 'assistance',
        title: 'AI Shopping Assistance',
        shopperQuery: 'Which skincare step goes first for dry, sensitive skin?',
        assistantReply:
          'Apply Calming Moisturizer on damp skin first, then seal with 3 drops of Regenerative Oil Serum at night.',
        matchedItems: [
          {
            name: 'Regenerative Oil Serum',
            detail: '30ml · Fragrance-free botanical blend',
            price: '$68.00',
            image: '/src/assets/images/jara_cat_beauty_1797256386679.jpg',
          },
        ],
      },
      {
        id: 'recommendations',
        title: 'Personalized Recommendations',
        shopperQuery: 'Customers viewing Ethiopia Yirgacheffe Roast often add...',
        assistantReply:
          'Pairing light-roast floral beans with our 02 stoneware dripper increases average basket completion.',
        matchedItems: [
          {
            name: 'Ethiopia Yirgacheffe Pour-Over Set',
            detail: 'Light Roast 340g · Ceramic Dripper',
            price: '$54.00',
            image: '/src/assets/images/jara_cat_food_1797256385609.jpg',
          },
          {
            name: 'Ribbed Stoneware Vessel',
            detail: 'Matte Chalk Glaze · Dining & Kitchen',
            price: '$92.00',
            image: '/src/assets/images/jara_cat_home_1797256386154.jpg',
          },
        ],
      },
      {
        id: 'experiences',
        title: 'Smarter Customer Experiences',
        shopperQuery: 'Can I compare delivery windows and gift wrap before checkout?',
        assistantReply:
          'Express courier arrives tomorrow by 2:00 PM; complimentary linen gift wrap is automatically selected.',
        matchedItems: [
          {
            name: 'Minima Leather Timepiece',
            detail: 'Next-day dispatch · Express eligible',
            price: '$295.00',
            image: '/src/assets/images/jara_cat_jewelry_1797256385890.jpg',
          },
        ],
      },
      {
        id: 'info',
        title: 'Product Information Assistance',
        shopperQuery: 'Do these headphones support USB-C audio and dual pairing?',
        assistantReply:
          'Yes — supports Bluetooth 5.3 multipoint connection for two active devices plus wired USB-C lossless mode.',
        matchedItems: [
          {
            name: 'Studio Graphite ANC Headphones',
            detail: '40h battery · Multipoint · USB-C',
            price: '$320.00',
            image: '/src/assets/images/jara_cat_electronics_1797256385964.jpg',
          },
        ],
      },
    ],
  },
  designs: {
    heading: 'Beautiful Storefronts. Built for Your Brand.',
    description:
      'Create a unique online store that reflects your brand identity. Choose professional storefront designs, customize your layout, showcase your products, and deliver a consistent shopping experience.',
    exploreBtn: 'Explore Store Designs',
    buildBtn: 'Build Your Store',
    showcases: [
      {
        id: 'fashion',
        label: 'Fashion & Clothing',
        shortCategory: 'FASHION',
        templateCount: 18,
        templateThumb: '/assets/aistudio/tpl_thumb_1.png',
        storeName: 'Noor Atelier',
        domain: 'nooratelier.jara.store',
        headline: 'Minimalist Outerwear & Leather Goods',
        subcopy: 'Seasonal tailoring, capsule essentials, and effortless fit guidance.',
        image: '/src/assets/images/jara_cat_fashion_1797256385174.jpg',
        featuredProduct: 'Structured Tailored Linen Coat',
        price: '$245.00',
        aiPrompt: 'Breathable neutral coat for spring travel',
        aiSummary:
          'Matched 100% Belgian linen weave with relaxed shoulder cut and matching leather carryall.',
        palette: ['#0F172A', '#D6CFC4', '#0F766E'],
      },
      {
        id: 'beauty',
        label: 'Beauty & Cosmetics',
        shortCategory: 'BEAUTY',
        templateCount: 14,
        templateThumb: '/assets/aistudio/tpl_thumb_2.png',
        storeName: 'Aurora Botanical',
        domain: 'aurorabotanical.jara.store',
        headline: 'Clean Daily Rituals & Skin Barrier Care',
        subcopy: 'Ingredient-transparent formulations matched by skin profile.',
        image: '/src/assets/images/jara_cat_beauty_1797256386679.jpg',
        featuredProduct: 'Regenerative Oil Serum · 30ml',
        price: '$68.00',
        aiPrompt: 'Gentle hydrating routine for dry sensitive skin',
        aiSummary:
          'Recommended Regenerative Oil Serum paired with Calming Moisturizer for evening barrier repair.',
        palette: ['#1E293B', '#EAE4DC', '#0D9488'],
      },
      {
        id: 'electronics',
        label: 'Electronics',
        shortCategory: 'ELECTRONICS',
        templateCount: 12,
        templateThumb: '/assets/aistudio/tpl_thumb_4.png',
        storeName: 'Kinetix Acoustics',
        domain: 'kinetix.jara.store',
        headline: 'Precision Audio & Smart Desk Hardware',
        subcopy: 'Wireless studio acoustics and architectural speakers engineered for clarity.',
        image: '/src/assets/images/jara_cat_electronics_1797256385964.jpg',
        featuredProduct: 'Studio Graphite ANC Headphones',
        price: '$320.00',
        aiPrompt: 'Compare battery life and multipoint Bluetooth',
        aiSummary:
          '40-hour ANC battery, USB-C lossless audio, and instant dual-device switching across laptop and phone.',
        palette: ['#0F172A', '#CBD5E1', '#0284C7'],
      },
      {
        id: 'jewelry',
        label: 'Jewelry & Accessories',
        shortCategory: 'JEWELRY',
        templateCount: 10,
        templateThumb: '/assets/aistudio/tpl_thumb_6.png',
        storeName: 'Minima Studio',
        domain: 'minimastudio.jara.store',
        headline: 'Sculptural Gold & Architectural Timepieces',
        subcopy: 'Fine everyday pieces crafted in recycled gold and vegetable-tanned leather.',
        image: '/src/assets/images/jara_cat_jewelry_1797256385890.jpg',
        featuredProduct: 'Brushed 18k Dome Signet Ring',
        price: '$390.00',
        aiPrompt: 'Minimalist gold timepiece and everyday ring gift',
        aiSummary:
          'Paired 36mm brushed brass dial watch with sculpted satin-finish ring in gift-ready packaging.',
        palette: ['#18181B', '#E7DFD3', '#B45309'],
      },
      {
        id: 'home',
        label: 'Home & Lifestyle',
        shortCategory: 'HOME & LIVING',
        templateCount: 16,
        templateThumb: '/assets/aistudio/tpl_thumb_5.png',
        storeName: 'Sora Living',
        domain: 'soraliving.jara.store',
        headline: 'Tactile Ceramics & Warm Architectural Lighting',
        subcopy: 'Hand-thrown stoneware, brushed brass lamps, and calm interior objects.',
        image: '/src/assets/images/jara_cat_home_1797256386154.jpg',
        featuredProduct: 'Ribbed Stoneware Vessel & Brass Lamp',
        price: '$185.00',
        aiPrompt: 'Warm bedside lighting with neutral ceramic accents',
        aiSummary:
          'Curated warm 2700K dome task lamp with matte stoneware vessel sized for oak consoles.',
        palette: ['#292524', '#E5DED3', '#0F766E'],
      },
      {
        id: 'food',
        label: 'Food & Beverages',
        shortCategory: 'FOOD & BEV',
        templateCount: 11,
        templateThumb: '/assets/aistudio/tpl_thumb_7.png',
        storeName: 'Harvest & Bloom',
        domain: 'harvestbloom.jara.store',
        headline: 'Single-Origin Roasts & Cold-Pressed Pantry',
        subcopy: 'Small-batch Ethiopian beans, estate olive oil, and artisan pour-over ware.',
        image: '/src/assets/images/jara_cat_food_1797256385609.jpg',
        featuredProduct: 'Ethiopia Yirgacheffe & Pour-Over Set',
        price: '$54.00',
        aiPrompt: 'Light roast floral coffee with ceramic dripper',
        aiSummary:
          'Bright jasmine and bergamot tasting notes, paired with 02 speckled stoneware dripper.',
        palette: ['#1C1917', '#F3EFE9', '#0D9488'],
      },
    ],
  },
  ecosystem: {
    heading: 'Everything Works Better Together.',
    description:
      'Connect your store with the essential services that keep your business running. Bring payments, shipping, marketing, sales, and business management tools together in one connected ecosystem.',
    cta: 'Explore Integrations',
    modalTitle: 'JARA Integration Ecosystem',
    modalCategory: 'Connected Services',
    modalBody: [
      'JARA connects payments, shipping providers, marketing channels, POS registers, and accounting workflows in a single merchant workspace.',
      'Enable supported payment gateways, automated courier shipping rates, social commerce feeds, and multi-channel inventory sync directly from your store settings.',
    ],
    categories: [
      {
        id: 'payments',
        title: 'Payments',
        summary: 'Accept local and international transactions through trusted checkout gateways.',
        items: ['Online Payment Gateways', 'Digital Payment Methods', 'Checkout Solutions'],
      },
      {
        id: 'shipping',
        title: 'Shipping & Delivery',
        summary: 'Automate carrier rates, waybills, and real-time parcel tracking.',
        items: ['Shipping Providers', 'Order Fulfillment', 'Delivery Tracking'],
      },
      {
        id: 'marketing',
        title: 'Marketing',
        summary: 'Sync your product feed directly with ad networks and social storefronts.',
        items: ['Social Media Channels', 'Advertising Platforms', 'Marketing Tools'],
      },
      {
        id: 'business',
        title: 'Business Management',
        summary: 'Keep online inventory, retail POS registers, and accounting ledgers unified.',
        items: ['POS Systems', 'Accounting Tools', 'Inventory Management'],
      },
    ],
  },
  howItWorks: {
    accentTitle: 'Launch. Manage. Grow.',
    heading: 'Launch Your Online Store in Three Simple Steps.',
    description:
      'Getting started with JARA is simple. Follow a few easy steps and turn your business idea into an online shopping destination.',
    cta: 'Get Started Today',
    steps: [
      {
        step: 'Step 01',
        title: 'Create Your Account',
        description:
          'Sign up and access your JARA dashboard to begin building your online business.',
      },
      {
        step: 'Step 02',
        title: 'Build Your Store',
        description:
          'Choose your design, add products, configure payments, and set up your delivery options.',
      },
      {
        step: 'Step 03',
        title: 'Launch & Grow',
        description:
          'Publish your store, start receiving orders, and manage your business from one place.',
      },
    ],
  },
  dashboard: {
    heading: 'Your Entire Business. One Powerful Dashboard.',
    description:
      'Take control of your business with a centralized dashboard that makes everyday store management easier.',
    cta: 'Explore the Platform',
    modulesTitle: 'Dashboard Modules',
    previewTag: 'Store Preview',
    tabs: [
      {
        id: 'sales',
        label: 'Sales Overview',
        headline: 'Daily Revenue & Storefront Conversion',
        metrics: [
          { label: 'Gross Sales', value: '$18,420.00', note: 'Last 30 days' },
          { label: 'Completed Orders', value: '312', note: '98.4% fulfilled' },
          { label: 'Average Order Value', value: '$59.04', note: 'AI bundles included' },
        ],
        rows: [
          { col1: 'Tailored Linen Coat', col2: '64 units', col3: '$15,680.00', status: 'In Stock' },
          { col1: 'Regenerative Oil Serum', col2: '118 units', col3: '$8,024.00', status: 'Low Alert' },
          { col1: 'Studio Graphite ANC', col2: '42 units', col3: '$13,440.00', status: 'In Stock' },
        ],
      },
      {
        id: 'products',
        label: 'Product & Inventory Management',
        headline: 'Centralized Catalog & Stock Thresholds',
        metrics: [
          { label: 'Active SKUs', value: '148', note: '6 Collections' },
          { label: 'Low Stock Items', value: '4', note: 'Reorder alerts active' },
          { label: 'Synced Channels', value: '3', note: 'Web · Mobile · POS' },
        ],
        rows: [
          { col1: 'SKU-104 · Linen Coat (Oatmeal)', col2: '28 remaining', col3: '$245.00', status: 'Active' },
          { col1: 'SKU-209 · Oil Serum 30ml', col2: '9 remaining', col3: '$68.00', status: 'Restock' },
          { col1: 'SKU-312 · 18k Dome Ring', col2: '19 remaining', col3: '$390.00', status: 'Active' },
        ],
      },
      {
        id: 'orders',
        label: 'Order Tracking',
        headline: 'Real-Time Fulfillment & Courier Dispatch',
        metrics: [
          { label: 'Pending Dispatch', value: '14', note: 'Same-day pickup' },
          { label: 'In Transit', value: '47', note: 'Live tracking synced' },
          { label: 'Delivered (7d)', value: '129', note: 'Zero exceptions' },
        ],
        rows: [
          { col1: 'Order #JR-4821', col2: 'Layla Mansour', col3: '$245.00', status: 'Dispatched' },
          { col1: 'Order #JR-4820', col2: 'Omar Al-Harbi', col3: '$122.00', status: 'Packing' },
          { col1: 'Order #JR-4819', col2: 'Sara Haddad', col3: '$390.00', status: 'Delivered' },
        ],
      },
      {
        id: 'customers',
        label: 'Customer Management',
        headline: 'Shopper Profiles & Repeat Order History',
        metrics: [
          { label: 'Total Customers', value: '1,284', note: 'Verified profiles' },
          { label: 'Repeat Buyers', value: '34.2%', note: 'Last 90 days' },
          { label: 'AI Assisted Orders', value: '41%', note: 'Product discovery' },
        ],
        rows: [
          { col1: 'Nadia Karim', col2: '6 orders · Fashion', col3: '$1,140.00', status: 'VIP' },
          { col1: 'Tariq Nasser', col2: '4 orders · Tech', col3: '$785.00', status: 'Active' },
          { col1: 'Reem Saleh', col2: '3 orders · Beauty', col3: '$264.00', status: 'Active' },
        ],
      },
      {
        id: 'payments',
        label: 'Payment Overview',
        headline: 'Checkout Settlements & Gateway Reconciliation',
        metrics: [
          { label: 'Settled Balance', value: '$16,890.00', note: 'Ready for payout' },
          { label: 'Pending Clearance', value: '$1,530.00', note: '24h cycle' },
          { label: 'Checkout Success', value: '99.1%', note: 'Cards & wallets' },
        ],
        rows: [
          { col1: 'Card & Apple Pay', col2: '248 transactions', col3: '$14,910.00', status: 'Settled' },
          { col1: 'Digital Wallet Split', col2: '49 transactions', col3: '$2,740.00', status: 'Settled' },
          { col1: 'Cash on Delivery', col2: '15 orders', col3: '$770.00', status: 'Pending' },
        ],
      },
      {
        id: 'marketing',
        label: 'Marketing Performance',
        headline: 'Campaign Redemptions & Storefront Traffic',
        metrics: [
          { label: 'Active Campaigns', value: '3', note: 'Seasonal & Loyalty' },
          { label: 'Coupon Redemptions', value: '86', note: 'WELCOME15 top code' },
          { label: 'Attributed Revenue', value: '$4,920.00', note: 'Direct & social' },
        ],
        rows: [
          { col1: 'Code: WELCOME15', col2: '52 uses', col3: '$2,840.00', status: 'Running' },
          { col1: 'Bundle: Serum + Cream', col2: '24 uses', col3: '$1,560.00', status: 'Running' },
          { col1: 'Free Express Tier', col2: '10 uses', col3: '$520.00', status: 'Scheduled' },
        ],
      },
      {
        id: 'analytics',
        label: 'Business Analytics',
        headline: 'Storefront Insights & Category Velocity',
        metrics: [
          { label: 'Storefront Sessions', value: '14,920', note: '74% Mobile traffic' },
          { label: 'Search-to-Cart Rate', value: '8.6%', note: 'AI Discovery active' },
          { label: 'Top Category', value: 'Fashion', note: '42% of store revenue' },
        ],
        rows: [
          { col1: 'Mobile Storefront', col2: '11,040 visits', col3: '$13,210.00', status: 'Primary' },
          { col1: 'Desktop Web', col2: '3,880 visits', col3: '$5,210.00', status: 'Steady' },
          { col1: 'AI Assistant Queries', col2: '2,190 queries', col3: '91% helpful', status: 'Active' },
        ],
      },
    ],
  },
  whyJara: {
    heading: "Everything You Need. Nothing You Don't.",
    description:
      'JARA combines intelligent technology, essential business tools, and simple store management to help businesses operate more efficiently.',
    benefits: [
      {
        title: 'Easy to Use',
        description: 'Build and manage your store without technical expertise.',
      },
      {
        title: 'AI-Powered',
        description: 'Bring intelligent shopping experiences to your customers.',
      },
      {
        title: 'All-in-One Platform',
        description: 'Manage your business operations from one place.',
      },
      {
        title: 'Flexible & Scalable',
        description: 'Support your business as it grows.',
      },
      {
        title: 'Connected Solutions',
        description: 'Integrate essential services and tools.',
      },
      {
        title: 'Customer Focused',
        description: 'Create convenient and engaging shopping experiences.',
      },
    ],
  },
  pricing: {
    topLabel: 'SIMPLE & FLEXIBLE PRICING',
    heading: 'Choose the Right Plan for Your Business.',
    description:
      "Start with the essentials and upgrade as your business grows. Find a plan that matches your store's needs.",
    monthlyLabel: 'Monthly',
    yearlyLabel: 'Yearly',
    footerText:
      'Not sure which plan is right for you? Our team can help you find the right solution for your business.',
    compareBtn: 'Compare All Plans',
    plans: [
      {
        id: 'free',
        name: 'Free',
        label: 'Plan 01',
        monthlyPrice: '0 BHD / Forever',
        yearlyPrice: '0 BHD / Forever',
        billingNote: 'No credit card required · 1% checkout fee',
        description: 'Perfect for businesses launching their first store locally.',
        features: [
          'Unlimited Products',
          'Custom Domain',
          '250 AI Credits / month',
          'Local Payment Gateway',
          'Custom Shipping Options',
          '1% Checkout Fee',
        ],
        cta: 'Start for Free',
      },
      {
        id: 'growth',
        name: 'Growth',
        label: 'Plan 02',
        monthlyPrice: '11 BHD / month',
        yearlyPrice: '110 BHD / year',
        billingNote: 'Save 17% yearly · 0% sales commission',
        description: 'For stores selling across the GCC and looking to grow.',
        features: [
          'Everything in Free',
          '0% Sales Commission',
          '2 Languages (Arabic + English)',
          'All GCC Currencies (BHD, OMR, QAR)',
          'Tracking Pixels & Custom Code',
          'Priority Support',
        ],
        cta: 'Choose Growth',
        highlighted: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        label: 'Plan 03',
        monthlyPrice: 'Custom',
        yearlyPrice: 'Custom',
        billingNote: 'Tailored SLA & architecture',
        description:
          'For established brands requiring custom integrations and dedicated support.',
        features: [
          'Everything in Growth',
          'Custom Integrations (e.g. Odoo)',
          'Dedicated Servers & Infrastructure',
          'Multi-store Management',
          'Custom AI Workflows',
          'Dedicated Account Team',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
  testimonials: {
    heading: 'Helping Businesses Move Forward.',
    description:
      'Every successful business starts with an idea. JARA is designed to help entrepreneurs and established businesses turn their ideas into connected online shopping experiences.',
    note: 'Note: These are placeholder testimonial examples. Replace with genuine customer feedback before publishing.',
    items: [
      {
        quote:
          'Managing our online business has become much simpler with everything organized in one place.',
        author: 'Sample Merchant Feedback',
        role: 'Retail & Boutique Operations',
      },
      {
        quote:
          'Having store management and essential business tools together makes daily operations easier.',
        author: 'Sample Merchant Feedback',
        role: 'Direct-to-Consumer Storefront',
      },
      {
        quote:
          'An easy way to build an online presence and manage our growing business.',
        author: 'Sample Merchant Feedback',
        role: 'Emerging Online Brand',
      },
    ],
  },
  faq: {
    heading: "Got Questions? We've Got Answers.",
    description:
      'Find answers to common questions about building, managing, and growing your online store with JARA.',
    items: [
      {
        q: 'Q1. What is JARA?',
        a: 'JARA is an AI-powered e-commerce platform that helps businesses create online stores, manage products, process orders, and deliver smarter shopping experiences.',
      },
      {
        q: 'Q2. Do I need coding experience to create a store?',
        a: 'No. JARA is designed to make store creation simple, allowing you to build and customize your online storefront without coding knowledge.',
      },
      {
        q: 'Q3. Can I manage all my products and orders from one place?',
        a: 'Yes. You can manage your product catalog, inventory, orders, and customer information through your centralized dashboard.',
      },
      {
        q: 'Q4. Does JARA support online payments?',
        a: 'JARA is designed to connect with payment solutions so customers can complete purchases through convenient checkout options. Available providers depend on supported integrations.',
      },
      {
        q: 'Q5. Can I connect my own domain?',
        a: 'Yes. You can connect your business domain to create a professional online store address.',
      },
      {
        q: 'Q6. Can I integrate shipping services?',
        a: "Yes. JARA's e-commerce ecosystem is designed to support shipping integrations and order fulfillment workflows.",
      },
      {
        q: 'Q7. Does JARA offer AI-powered features?',
        a: 'Yes. JARA focuses on intelligent shopping experiences, including AI-powered shopping assistance and product discovery.',
      },
      {
        q: 'Q8. What pricing plans does JARA offer?',
        a: "JARA's proposed plans include Free, Starter, Growth, and Enterprise options. Final pricing and included features will be confirmed by JARA.",
      },
      {
        q: 'Q9. Can I upgrade my plan later?',
        a: "The proposed plan structure is designed to support businesses as they grow. Upgrade availability will depend on JARA's final subscription policies.",
      },
      {
        q: 'Q10. How can I get support?',
        a: "You can contact the JARA support team through the website's contact channels for assistance and guidance.",
      },
    ],
  },
  finalCta: {
    topLabel: 'YOUR BUSINESS. YOUR NEXT CHAPTER.',
    heading: 'Ready to Build a Smarter Online Store?',
    description:
      'Bring your products, customers, and business operations together with JARA. Start building your online store and experience a smarter way to grow.',
    primaryBtn: 'Get Started Free',
    secondaryBtn: 'Contact Our Team',
  },
  footer: {
    tagline: 'A smarter AI shopping experience for your customers.',
    description:
      'JARA empowers businesses with intelligent e-commerce solutions to build, manage, and grow their online stores.',
    newsletterHeading: 'Stay Ahead with JARA.',
    newsletterDescription:
      'Subscribe to receive the latest updates, insights, and e-commerce tips.',
    newsletterPlaceholder: 'Enter your email address',
    newsletterButton: 'Subscribe',
    newsletterError: 'Please enter a valid email address.',
    newsletterSuccess: 'Thank you for subscribing to JARA updates.',
    copyright: '© 2026 JARA. All Rights Reserved.',
    bottomTagline: 'A Smarter AI Shopping Experience for Your Customers.',
    columns: [
      {
        heading: 'Platform',
        links: [
          { label: 'Store Builder', target: '#designs' },
          { label: 'AI Shopping Experience', target: '#features' },
          { label: 'Product Management', target: '#features' },
          { label: 'Order Management', target: '#features' },
          { label: 'Payment Solutions', target: '#integrations' },
          { label: 'Shipping & Delivery', target: '#integrations' },
          { label: 'Integrations', target: '#integrations' },
        ],
      },
      {
        heading: 'Resources',
        links: [
          { label: 'Help Center', modalTitle: 'JARA Help Center' },
          { label: 'FAQs', target: '#faq' },
          { label: 'Guides & Tutorials', modalTitle: 'Guides & Tutorials' },
          { label: 'Blog', modalTitle: 'JARA Insights & Blog' },
          { label: 'Documentation', modalTitle: 'Platform Documentation' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About JARA', target: '#about' },
          { label: 'Contact Us', contact: true },
          { label: 'Careers', modalTitle: 'Careers at JARA' },
          { label: 'Partners', modalTitle: 'JARA Partner Ecosystem' },
        ],
      },
      {
        heading: 'Legal',
        links: [
          { label: 'Privacy Policy', modalTitle: 'Privacy Policy' },
          { label: 'Terms & Conditions', modalTitle: 'Terms & Conditions' },
          { label: 'Cookie Policy', modalTitle: 'Cookie Policy' },
          { label: 'Refund Policy', modalTitle: 'Refund Policy' },
        ],
      },
    ],
    infoCategory: 'JARA Information',
    infoBodyPrefix: 'Access detailed guidance and merchant standards for',
    infoBodySuffix:
      'across the JARA e-commerce platform. For account-specific assistance or partnership requests, reach out to our team directly via Contact Us.',
  },
  modals: {
    closeLabel: 'Close modal',
    signupEyebrow: 'Start Your Store',
    signupTitle: 'Create Your JARA Account',
    selectedPlanLabel: 'Selected plan:',
    storeNameLabel: 'Store Name',
    storeNamePlaceholder: 'e.g. Noor Atelier',
    storePreviewLabel: 'Store address preview:',
    categoryLabel: 'Category',
    planLabel: 'Plan',
    businessEmailLabel: 'Business Email',
    businessEmailPlaceholder: 'you@company.com',
    createFreeStoreBtn: 'Create Free Store',
    signupErrName: 'Please enter a name for your online store.',
    signupErrEmail: 'Please enter a valid business email address.',
    signupSuccess: (plan, slug, email) =>
      `Your ${plan} store workspace (${slug}.jara.store) is reserved for ${email}.`,
    doneBtn: 'Done',
    loginEyebrow: 'Merchant Access',
    loginTitle: 'Log In to JARA',
    loginSubtitle: 'Access your store dashboard, catalog, and orders.',
    emailLabel: 'Email Address',
    emailPlaceholder: 'merchant@store.com',
    passwordLabel: 'Password',
    loginBtn: 'Log In',
    newToJara: 'New to JARA?',
    loginErrEmail: 'Please enter your account email address.',
    loginErrPass: 'Please enter a password of at least 6 characters.',
    loginSuccess: (email) => `Sign-in verification ready for ${email}.`,
    contactEyebrow: 'Contact JARA',
    contactDefaultTitle: 'Contact Our Team',
    contactSubtitle:
      'Ask about pricing, enterprise integrations, or launching your online store.',
    workEmailLabel: 'Work Email',
    workEmailPlaceholder: 'you@company.com',
    messageLabel: 'How can we help?',
    messagePlaceholder:
      'Tell us about your products, expected volume, or integration needs...',
    sendMessageBtn: 'Send Message',
    contactErrEmail: 'Please enter a valid email address.',
    contactErrMessage: 'Please include a brief note about your store or inquiry.',
    contactSuccess: (email) =>
      `Thank you. Our team has received your inquiry and will reply to ${email}.`,
    compareTitle: 'Compare All JARA Plans',
    compareSubtitle: 'Side-by-side overview across Free, Growth, and Enterprise.',
    capabilityHeader: 'Capability',
    askTeamBtn: 'Ask Our Team',
    startFreeBtn: 'Start for Free',
    compareRows: [
      {
        feature: 'Plan Pricing',
        values: ['0 BHD / Forever', '11 BHD / mo · 110 BHD / yr', 'Custom / yr'],
      },
      {
        feature: 'Checkout Fee',
        values: ['1% checkout fee', '0% commission', 'Custom'],
      },
      {
        feature: 'Unlimited Products & Custom Domain',
        values: ['Included', 'Included', 'Included'],
      },
      {
        feature: 'Languages & GCC Currencies',
        values: ['1 Language · 1 Currency', '2 Languages · All GCC', 'Multi-store Global'],
      },
      {
        feature: 'Tracking Pixels & Custom Code',
        values: ['—', 'Included', 'Included'],
      },
      {
        feature: 'AI Credits & Workflows',
        values: ['250 credits / mo', '250–500 credits / mo', 'Custom AI Workflows'],
      },
      {
        feature: 'Dedicated Account Support & SLA',
        values: ['WhatsApp Support', 'Priority Support', 'Dedicated Team & SLA'],
      },
    ],
    contactSupportBtn: 'Contact Support',
    closeBtn: 'Close',
  },
  outsetaUi: {
    headerQuickBadge: 'No coding required · Start free',
    heroLeftNote: 'See what merchants are building',
    heroRightNote: '24/7 AI-powered storefronts',
    builtOnJara: 'Built on JARA',
    templatesLabel: 'Templates',
    builtOnLabel: 'Built on',
    ecosystemViewAll: 'View all',
    playgroundCallout: 'PLAY WITH LIVE COMPONENTS',
    appearanceLabel: 'Appearance',
    lightLabel: 'Light',
    darkLabel: 'Dark',
    storeStyleLabel: 'Storefront Preset',
    segmentLabel: 'Business Stage',
    brandColorLabel: 'Brand color',
    cornerRadiusLabel: 'Corner radius',
    sharpLabel: 'Sharp',
    roundedLabel: 'Rounded',
    bentoEyebrow: 'ALL-IN-ONE E-COMMERCE PLATFORM',
    bentoChecklist: [
      'Online Store Builder',
      'Payment Solutions',
      'Shipping & Delivery',
      'POS Integration',
    ],
    bentoCrmTitle: 'Customer & Order Management',
    bentoCrmDesc: 'All of your shopper data, order history, and fulfillment statuses in one place.',
    bentoCrmRows: [
      { name: 'Layla Mansour', badge: 'VIP' },
      { name: 'Omar Al-Harbi', badge: 'ACTIVE' },
      { name: 'Nadia Karim', badge: 'SHIPPED' },
      { name: 'Tariq Nasser', badge: 'ACTIVE' },
    ],
    bentoMarketingTitle: 'Marketing, Promotions & Alerts',
    bentoMarketingDesc:
      'Discount campaigns, promotional offers, and instant customer updates in one unified platform.',
    bentoMarketingRows: [
      { title: 'WELCOME15 Launch Campaign', subtitle: 'Autumn Storewide Offer', badge: 'ACTIVE' },
      { title: 'Order #JR-4821 Confirmed', subtitle: 'customer@nooratelier.store', badge: 'DELIVERED' },
      { title: 'AI Cart Recovery Prompt', subtitle: 'Personalized bundle alert', badge: 'CONVERTED' },
    ],
    bentoSupportTitle: 'AI Shopping Assistance',
    bentoSupportDesc:
      'Guide shoppers instantly with AI-powered product discovery and answers right on your storefront.',
    bentoSupportUser: 'Does this linen coat come in Oatmeal size M?',
    bentoSupportReply: 'Yes! Oatmeal size M is in stock and ships today with complimentary wrap.',
    bentoSupportClose: 'Added to cart automatically',
    bentoFlowTitle: 'Connected Ecosystem & Storefront',
    bentoFlowDesc:
      'Connect custom domains, payment gateways, courier delivery, and retail POS in minutes.',
    bentoFlowNodes: ['Storefront', 'Checkout & AI', 'Delivered'],
    bentoReportsTitle: 'Analytics & Reports',
    bentoReportsDesc:
      'Monitor daily sales, track storefront velocity, and turn store insights into confident growth.',
    bentoReportsLabel: 'Monthly Sales',
    bentoReportsValue: '$49,835',
    beforeLabel: 'Before',
    afterLabel: 'After',
    beforeItems: [
      'Constant switching between disconnected apps',
      'Manual inventory updates across online & retail',
      'Complex technical setup & coding overhead',
      'Scattered customer profiles & order spreadsheets',
      'Multiple costly third-party subscriptions',
      'No built-in AI shopping discovery',
    ],
    afterItems: [
      'One intelligent platform for your entire store',
      'Easy visual store builder with zero coding',
      'AI-powered shopping & product discovery',
      'Centralized products, orders & customer profiles',
      'Connected payment, shipping & POS integrations',
      'Real-time sales analytics & scalable plans',
    ],
    footerBadges: ['AI-POWERED COMMERCE', '24/7 STORE UPTIME', 'ALL SYSTEMS ACTIVE'],
  },
};
