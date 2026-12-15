import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coffee,
  CreditCard,
  Gem,
  Headphones,
  Home,
  Mail,
  MessageSquare,
  Package,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import type { Locale, ModalKind, SiteContent } from '../data/jaraContent';
import { ResilientImage } from './ResilientImage';

interface Option4HeroAndLifecycleProps {
  locale: Locale;
  content: SiteContent;
  onOpenModal: (modal: ModalKind) => void;
}

interface HeroTemplateItem {
  id: string;
  name: string;
  studio: string;
  image: string;
  logo: string;
  isNew?: boolean;
}

export function Option4HeroAndLifecycle({
  locale,
  content,
  onOpenModal,
}: Option4HeroAndLifecycleProps) {
  const [heroTabIdx, setHeroTabIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(2);
  const [igLink, setIgLink] = useState('');
  const isRtl = locale === 'ar';

  const heroCategories: {
    id: string;
    badge: string;
    tag: string;
    Icon: typeof Shirt;
    title: string;
    description: string;
    cta: string;
    templates: HeroTemplateItem[];
  }[] = isRtl
    ? [
        {
          id: 'fashion',
          badge: 'الأزياء والملابس',
          tag: '١٨ قالب',
          Icon: Shirt,
          title: 'واجهات متاجر عصرية لعلامات الأزياء',
          description:
            'اعرض المجموعات الموسمية ودليل المقاسات وتنسيقات الإطلالات بقوالب احترافية سريعة التصفح دون برمجة.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'warmtide',
              name: 'وورمتايد',
              studio: 'نور أتيليه',
              image: '/assets/templates/tpl_warmtide.webp',
              logo: '/assets/templates/icon_warmtide.webp',
              isNew: true,
            },
            {
              id: 'chiaroscuro',
              name: 'كياروسكورو',
              studio: 'أتيليه مود',
              image: '/assets/templates/wf_cdn_3.webp',
              logo: '/assets/templates/icon_verenne.webp',
            },
            {
              id: 'taped',
              name: 'تيبد لوكبوك',
              studio: 'ستوديو رومان',
              image: '/assets/templates/tpl_taped.webp',
              logo: '/assets/templates/icon_taped.webp',
              isNew: true,
            },
          ],
        },
        {
          id: 'beauty',
          badge: 'الجمال والعناية',
          tag: 'جديد',
          Icon: Sparkles,
          title: 'تجربة تسوّق أنيقة لمستحضرات التجميل',
          description:
            'قدّم تفاصيل المكونات وروتين العناية اليومي مع توصيات ذكية تساعد عملاءك على اختيار المنتج الأنسب.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'halvie',
              name: 'هالفي للعناية',
              studio: 'أورورا النباتية',
              image: '/assets/templates/tpl_halvie.webp',
              logo: '/assets/templates/icon_halvie.webp',
              isNew: true,
            },
            {
              id: 'orelune',
              name: 'أوريلون سبا',
              studio: 'توب نوتش',
              image: '/assets/templates/tpl_orelune.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
            {
              id: 'mindbloom',
              name: 'مايند بلوم',
              studio: 'بلوسوم فلو',
              image: '/assets/templates/tpl_mindbloom.webp',
              logo: '/assets/templates/icon_mindbloom.webp',
            },
          ],
        },
        {
          id: 'electronics',
          badge: 'الإلكترونيات والتقنية',
          tag: '١٢ قالب',
          Icon: Headphones,
          title: 'تصاميم تقنية تبرز تفاصيل أجهزتك',
          description:
            'استعرض المواصفات الفنية والمقارنات الصوتية والصور عالية الدقة في واجهات مصممة لعلامات التقنية.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'booth',
              name: 'بوث للصوتيات',
              studio: 'كينتيكس',
              image: '/assets/templates/tpl_booth.webp',
              logo: '/assets/templates/icon_booth.webp',
              isNew: true,
            },
            {
              id: 'forje',
              name: 'فورج هاردوير',
              studio: 'ستوديو 8AM',
              image: '/assets/templates/tpl_forje.webp',
              logo: '/assets/templates/icon_forje.webp',
            },
            {
              id: 'thatstudio',
              name: 'ذات للأجهزة',
              studio: 'ستوديو ذات',
              image: '/assets/templates/wf_cdn_6.webp',
              logo: '/assets/templates/icon_varlow.webp',
            },
          ],
        },
        {
          id: 'jewelry',
          badge: 'المجوهرات والساعات',
          tag: 'جديد',
          Icon: Gem,
          title: 'واجهات فاخرة تليق بقطعك النادرة',
          description:
            'أبرز بريق التصاميم الذهبية والساعات المعمارية بمساحات عرض هادئة وتجربة شراء مخصصة للهدايا.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'verenne',
              name: 'ميزون فيرين',
              studio: 'مينيما ستوديو',
              image: '/assets/templates/tpl_verenne.webp',
              logo: '/assets/templates/icon_verenne.webp',
              isNew: true,
            },
            {
              id: 'presence',
              name: 'بريزنس غاليري',
              studio: 'دار المجوهرات',
              image: '/assets/templates/wf_cdn_1.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
            {
              id: 'varlow',
              name: 'فارلو كلاسيك',
              studio: 'زافر ميديا',
              image: '/assets/templates/tpl_varlow.webp',
              logo: '/assets/templates/icon_varlow.webp',
            },
          ],
        },
        {
          id: 'home',
          badge: 'المنزل وأسلوب الحياة',
          tag: '١٦ قالب',
          Icon: Home,
          title: 'متاجر دافئة للأثاث والديكور المنزلي',
          description:
            'نسّق الخزفيات والإضاءة وقطع الأثاث حسب الغرفة مع عروض باقات منزلية ترفع قيمة الطلب.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'travertine',
              name: 'ترافيرتين',
              studio: 'سورا للمنزل',
              image: '/assets/templates/tpl_travertine.webp',
              logo: '/assets/templates/icon_travertine.webp',
              isNew: true,
            },
            {
              id: 'granitt',
              name: 'غرانيت سبيس',
              studio: 'ماستر ثيمز',
              image: '/assets/templates/tpl_granitt.webp',
              logo: '/assets/templates/icon_granitt.webp',
            },
            {
              id: 'kurt',
              name: 'كورت للديكور',
              studio: 'كورت ستوديو',
              image: '/assets/templates/wf_cdn_5.webp',
              logo: '/assets/templates/icon_mindbloom.webp',
            },
          ],
        },
        {
          id: 'food',
          badge: 'الأغذية والمشروبات',
          tag: '١١ قالب',
          Icon: Coffee,
          title: 'قوالب طازجة للقهوة والمخبوزات والمنتجات',
          description:
            'فعّل الطلب السريع والتوصيل المحلي والاشتراكات الأسبوعية في واجهة جذابة وسهلة الطلب من الجوال.',
          cta: 'استكشف القوالب',
          templates: [
            {
              id: 'harvora',
              name: 'هارفورا',
              studio: 'ليو ويب',
              image: '/assets/templates/tpl_harvora.webp',
              logo: '/assets/templates/icon_harvora.webp',
              isNew: true,
            },
            {
              id: 'nomad',
              name: 'نوماد للمشروبات',
              studio: 'هارفست آند بلوم',
              image: '/assets/templates/tpl_taped.webp',
              logo: '/assets/templates/icon_taped.webp',
              isNew: true,
            },
            {
              id: 'roastery',
              name: 'محمصة أوريلون',
              studio: 'توب نوتش',
              image: '/assets/templates/tpl_orelune.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
          ],
        },
      ]
    : [
        {
          id: 'fashion',
          badge: 'Fashion & Apparel',
          tag: '18 Templates',
          Icon: Shirt,
          title: 'Editorial storefronts for modern fashion',
          description:
            'Showcase seasonal collections, curated lookbooks, and fit guidance in high-converting layouts built for apparel brands.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'warmtide',
              name: 'Warmtide',
              studio: 'EV Studio',
              image: '/assets/templates/tpl_warmtide.webp',
              logo: '/assets/templates/icon_warmtide.webp',
              isNew: true,
            },
            {
              id: 'chiaroscuro',
              name: 'Chiaroscuro',
              studio: 'Noor Atelier',
              image: '/assets/templates/wf_cdn_3.webp',
              logo: '/assets/templates/icon_verenne.webp',
            },
            {
              id: 'taped',
              name: 'Taped',
              studio: 'Roman Koby',
              image: '/assets/templates/tpl_taped.webp',
              logo: '/assets/templates/icon_taped.webp',
              isNew: true,
            },
          ],
        },
        {
          id: 'beauty',
          badge: 'Beauty & Skincare',
          tag: 'New',
          Icon: Sparkles,
          title: 'Clean, luminous designs for beauty brands',
          description:
            'Highlight hero formulas, ingredient rituals, and skincare bundles with interactive product discovery.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'halvie',
              name: 'Halvie',
              studio: 'Serevine Studio',
              image: '/assets/templates/tpl_halvie.webp',
              logo: '/assets/templates/icon_halvie.webp',
              isNew: true,
            },
            {
              id: 'orelune',
              name: 'Orelune',
              studio: 'Topnotch Studio',
              image: '/assets/templates/tpl_orelune.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
            {
              id: 'mindbloom',
              name: 'Mind Bloom',
              studio: 'Blossom Flow',
              image: '/assets/templates/tpl_mindbloom.webp',
              logo: '/assets/templates/icon_mindbloom.webp',
            },
          ],
        },
        {
          id: 'electronics',
          badge: 'Electronics & Tech',
          tag: '12 Templates',
          Icon: Headphones,
          title: 'Precision layouts built for tech hardware',
          description:
            'Present audio gear, smart devices, and technical specs clearly with instant comparison tools.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'booth',
              name: 'Booth Audio',
              studio: 'Dom Studio',
              image: '/assets/templates/tpl_booth.webp',
              logo: '/assets/templates/icon_booth.webp',
              isNew: true,
            },
            {
              id: 'forje',
              name: 'Forje',
              studio: '8AMDESIGN',
              image: '/assets/templates/tpl_forje.webp',
              logo: '/assets/templates/icon_forje.webp',
            },
            {
              id: 'thatstudio',
              name: 'THAT Hardware',
              studio: 'THAT Studio',
              image: '/assets/templates/wf_cdn_6.webp',
              logo: '/assets/templates/icon_varlow.webp',
            },
          ],
        },
        {
          id: 'jewelry',
          badge: 'Jewelry & Watches',
          tag: 'New',
          Icon: Gem,
          title: 'Refined storefronts for fine jewelry',
          description:
            'Frame sculptural gold pieces and architectural watches in calm galleries made for gifting.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'verenne',
              name: 'Maison Verenne',
              studio: 'CaseFlow',
              image: '/assets/templates/tpl_verenne.webp',
              logo: '/assets/templates/icon_verenne.webp',
              isNew: true,
            },
            {
              id: 'presence',
              name: 'Presence',
              studio: 'Minima Studio',
              image: '/assets/templates/wf_cdn_1.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
            {
              id: 'varlow',
              name: 'Varlow',
              studio: 'zafre media',
              image: '/assets/templates/tpl_varlow.webp',
              logo: '/assets/templates/icon_varlow.webp',
            },
          ],
        },
        {
          id: 'home',
          badge: 'Home & Living',
          tag: '16 Templates',
          Icon: Home,
          title: 'Warm galleries for interior & home goods',
          description:
            'Organize ceramics, lighting, and furniture collections by room with effortless bundle checkouts.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'travertine',
              name: 'Travertine',
              studio: 'Pixlify',
              image: '/assets/templates/tpl_travertine.webp',
              logo: '/assets/templates/icon_travertine.webp',
              isNew: true,
            },
            {
              id: 'granitt',
              name: 'Granitt',
              studio: 'Masterthemes',
              image: '/assets/templates/tpl_granitt.webp',
              logo: '/assets/templates/icon_granitt.webp',
            },
            {
              id: 'kurt',
              name: 'Kurt Objects',
              studio: 'Sora Living',
              image: '/assets/templates/wf_cdn_5.webp',
              logo: '/assets/templates/icon_mindbloom.webp',
            },
          ],
        },
        {
          id: 'food',
          badge: 'Food & Beverage',
          tag: '11 Templates',
          Icon: Coffee,
          title: 'Fresh storefronts for specialty food & drink',
          description:
            'Power single-origin coffee drops, pantry boxes, and local same-day delivery with zero friction.',
          cta: 'Explore templates',
          templates: [
            {
              id: 'harvora',
              name: 'Harvora',
              studio: 'LioWeb',
              image: '/assets/templates/tpl_harvora.webp',
              logo: '/assets/templates/icon_harvora.webp',
              isNew: true,
            },
            {
              id: 'nomad',
              name: 'Nomad Craft',
              studio: 'Harvest & Bloom',
              image: '/assets/templates/tpl_taped.webp',
              logo: '/assets/templates/icon_taped.webp',
              isNew: true,
            },
            {
              id: 'atelier-brew',
              name: 'Orelune Rituals',
              studio: 'Topnotch Studio',
              image: '/assets/templates/tpl_orelune.webp',
              logo: '/assets/templates/icon_orelune.webp',
            },
          ],
        },
      ];

  const activeCategory = heroCategories[heroTabIdx] || heroCategories[0];
  const ActiveCategoryIcon = activeCategory.Icon;

  const lifecycleStages = isRtl
    ? [
        {
          id: 'ig-link',
          step: '٠١',
          title: 'أضف رابط إنستغرام الخاص بك',
          summary:
            'فقط انسخ والصق رابط إنستغرام لعلامتك التجارية. سيسحب مساعدو الذكاء الاصطناعي منشوراتك وصورك لفهم منتجاتك وأسلوبك وجمهورك المستهدف.',
          bullets: [
            { icon: Store, text: 'استيراد تلقائي للمنتجات والصور من المنشورات' },
            { icon: Sparkles, text: 'فهم أسلوب العلامة التجارية والجمهور المستهدف' },
            { icon: CheckCircle2, text: 'إعداد الكتالوج الأولي خلال ثوانٍ معدودة' },
          ],
          toName: 'نور أتيليه',
          toAvatar: content.designs.showcases[0].image,
          ccEmail: 'import@jara.store',
          msgLine1: 'تم استيراد ٤٢ منشوراً وتصنيف المنتجات تلقائياً.',
          msgLine2: 'تم تحديد ألوان الهوية والأسعار وتنسيق واجهة المتجر.',
        },
        {
          id: 'ai-chat',
          step: '٠٢',
          title: 'تحدث مع مساعديك الأذكياء',
          summary:
            'تحدث مع كل مساعد ذكي وكأنه عضو مخصص في فريقك. اطلب تعديلات على المنتجات أو الألوان أو الشحن أو تفاصيل الإطلاق — وشاهدهم يحدثون كل شيء فوراً.',
          bullets: [
            { icon: Package, text: 'تعديل المنتجات والألوان والأسعار بالمحادثة' },
            { icon: Truck, text: 'ضبط خيارات الشحن والتوصيل وتفاصيل الإطلاق' },
            { icon: CheckCircle2, text: 'معاينة كل تحديث مباشرة في اللحظة نفسها' },
          ],
          toName: 'أورورا النباتية',
          toAvatar: content.designs.showcases[1].image,
          ccEmail: 'assistant@jara.store',
          msgLine1: 'تم تحديث ألوان الواجهة وإضافة شحن مجاني للخليج.',
          msgLine2: 'هل ترغب في تعديل أي تفاصيل أخرى قبل الإطلاق؟',
        },
        {
          id: 'store-ready',
          step: '٠٣',
          title: 'متجرك جاهز للبيع!',
          summary:
            'في أقل من ٥ دقائق، يصبح متجرك جاهزاً لاستقبال الطلبات وإدارة المخزون وخدمة عملائك تلقائياً — بكل هذه البساطة.',
          bullets: [
            { icon: CreditCard, text: 'استقبال الطلبات والمدفوعات فوراً على مدار الساعة' },
            { icon: Truck, text: 'إدارة المخزون وتتبع الشحنات تلقائياً' },
            { icon: Mail, text: 'خدمة العملاء والرد على استفساراتهم بذكاء' },
          ],
          toName: 'ليلى منصور',
          toAvatar: content.designs.showcases[3].image,
          ccEmail: 'ai@jara.store',
          msgLine1: 'متجرك المباشر انطلق في أقل من ٥ دقائق.',
          msgLine2: 'جارة AI يستقبل الطلبات ويخدم عملاءك الآن تلقائياً.',
        },
      ]
    : [
        {
          id: 'ig-link',
          step: '01',
          title: 'Drop your Instagram link',
          summary:
            "Just copy and paste your brand's Instagram link. Our AI assistants will pull your posts and photos to understand your products, style, and target audience.",
          bullets: [
            { icon: Store, text: 'Pulls your posts and photos into product listings' },
            { icon: Sparkles, text: 'Learns your brand style, palette & audience' },
            { icon: CheckCircle2, text: 'Zero manual catalog entry required' },
          ],
          toName: 'Noor Atelier',
          toAvatar: content.designs.showcases[0].image,
          ccEmail: 'import@jara.store',
          msgLine1: 'Pulled 42 product posts from @noor.atelier.',
          msgLine2: 'Brand palette, product specs & categories are ready.',
        },
        {
          id: 'ai-chat',
          step: '02',
          title: 'Chat with your assistants',
          summary:
            'Talk to each AI assistant like a dedicated team member. Request changes to products, colors, shipping, or launch details — and watch them update everything instantly.',
          bullets: [
            { icon: Package, text: 'Update products, colors & storefront layout via chat' },
            { icon: Truck, text: 'Configure shipping zones & launch details fast' },
            { icon: CheckCircle2, text: 'Watch every requested change apply live' },
          ],
          toName: 'Aurora Botanical',
          toAvatar: content.designs.showcases[1].image,
          ccEmail: 'assistant@jara.store',
          msgLine1: 'Updated storefront colors and added express GCC shipping.',
          msgLine2: 'Ready for any final tweaks before we publish live?',
        },
        {
          id: 'store-ready',
          step: '03',
          title: 'Your store is ready!',
          summary:
            'In under 5 minutes, your store is ready to take orders, manage inventory, and serve your customers automatically — simple as that.',
          bullets: [
            { icon: CreditCard, text: 'Live storefront ready to accept orders immediately' },
            { icon: Truck, text: 'Inventory & fulfillment managed automatically' },
            { icon: Mail, text: '24/7 AI shopper support serves every customer' },
          ],
          toName: 'Dominic Mills',
          toAvatar: content.designs.showcases[3].image,
          ccEmail: 'ai@jara.store',
          msgLine1: 'Your online store went live in under 5 minutes.',
          msgLine2: 'JARA AI is now taking orders & serving shoppers 24/7.',
        },
      ];

  const handleCycleHeroTab = (dir: -1 | 1) => {
    setHeroTabIdx((prev) => (prev + dir + heroCategories.length) % heroCategories.length);
  };

  return (
    <>
      {/* ====================================================================
          SECTION 1: CALENDLY EXACT ATMOSPHERIC HERO + CONNECTED ICON CAROUSEL + WEBFLOW TEMPLATES
          ==================================================================== */}
      <section id="home" className="bg-[#FFFFFF] px-2 sm:px-5 lg:px-7 pt-1 pb-2 overflow-hidden">
        <div className="option4-hero-gradient max-w-[1380px] mx-auto rounded-[22px] sm:rounded-[34px] relative pt-10 sm:pt-24 pb-10 sm:pb-20 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-3.5 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="option4-hero-title text-[2.15rem] min-[400px]:text-[2.55rem] sm:text-6xl lg:text-[4.5rem] tracking-[-0.036em] leading-[1.1] sm:leading-[1.08] text-[#FFFFFF] max-w-4xl mx-auto mb-4 sm:mb-5">
              {isRtl ? (
                <>
                  <span className="block">متجرك الإلكتروني</span>
                  <span className="block mt-1.5">
                    على بُعد{' '}
                    <span className="inline-block bg-[#FFFFFF] text-[#0B3558] italic px-3 sm:px-4 py-0.5 rounded-[10px] sm:rounded-[12px] mx-0.5 sm:mx-1 leading-[1.02] shadow-[0_10px_28px_rgba(11,53,88,0.16)]">
                      نقرة
                    </span>{' '}
                    واحدة.
                  </span>
                </>
              ) : (
                <>
                  <span className="block">Your online store</span>
                  <span className="block mt-1.5">
                    is one{' '}
                    <span className="inline-block bg-[#FFFFFF] text-[#0B3558] italic px-3 sm:px-4 py-0.5 rounded-[10px] sm:rounded-[12px] mx-0.5 sm:mx-1 leading-[1.02] shadow-[0_10px_28px_rgba(11,53,88,0.16)]">
                      click
                    </span>{' '}
                    away.
                  </span>
                </>
              )}
            </h1>

            <p className="text-[15px] sm:text-[18px] text-[#FFFFFF]/92 max-w-[600px] mx-auto leading-[1.55] mb-6 sm:mb-8">
              {isRtl
                ? 'أضف رابط إنستغرام الخاص بك وأطلق متجرك اليوم. لا يتطلب أي خبرة تقنية.'
                : 'Drop your Instagram link and launch your business today. No technical experience needed.'}
            </p>

            {/* Crisp White Elevated Instagram Quick-Launch Bar Matching Calendly Button Aesthetic */}
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                const cleaned = igLink.trim();
                onOpenModal({
                  type: 'signup',
                  plan: content.pricing.plans[0].name,
                  source: cleaned
                    ? `Option 4 Instagram Setup (${cleaned})`
                    : 'Option 4 Instagram Setup',
                });
              }}
              className="max-w-[620px] mx-auto mb-4 rounded-[14px] p-1.5 bg-[#FFFFFF] shadow-[0_12px_36px_rgba(11,53,88,0.18)] border border-[#FFFFFF] flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5"
            >
              <div className="flex-1 min-w-0 flex items-center gap-3 px-3.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <defs>
                    <linearGradient id="opt4-ig-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="35%" stopColor="#DD2A7B" />
                      <stop offset="70%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#opt4-ig-grad)" strokeWidth="2.1" />
                  <circle cx="12" cy="12" r="4.2" stroke="url(#opt4-ig-grad)" strokeWidth="2.1" />
                  <circle cx="17.3" cy="6.7" r="1.2" fill="url(#opt4-ig-grad)" />
                </svg>
                <input
                  type="text"
                  dir="ltr"
                  value={igLink}
                  onChange={(e) => setIgLink(e.target.value)}
                  placeholder="instagram.com/yourbrand"
                  aria-label={isRtl ? 'رابط إنستغرام' : 'Instagram link'}
                  className="w-full min-w-0 bg-transparent text-sm sm:text-[15px] font-medium text-[#0B3558] placeholder:text-[#476788]/65 focus:outline-none py-2.5 text-start"
                />
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-6 py-3 rounded-[10px] bg-[#006BFF] hover:bg-[#0055D4] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                {isRtl ? 'أنشئ متجري الآن' : 'Set up my store now'}
              </button>
            </form>

            <p className="text-[12px] sm:text-[12.5px] font-medium text-[#FFFFFF]/90 mb-8 sm:mb-10 px-2">
              {isRtl
                ? 'ابدأ مجاناً للأبد · مصممة لعلامات الخليج · دعم كامل مشمول'
                : 'Start free forever · Built for GCC brands · Full support included'}
            </p>
          </motion.div>

          {/* Exact Calendly-Style Connected Category Icon Carousel */}
          <div className="relative z-10 flex items-center justify-center gap-1.5 min-[400px]:gap-2 sm:gap-3.5 mb-3.5">
            <button
              type="button"
              aria-label="Previous category"
              onClick={() => handleCycleHeroTab(isRtl ? 1 : -1)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/15 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-1.5 min-[400px]:gap-2 sm:gap-3">
              {heroCategories.map((cat, idx) => {
                const Icon = cat.Icon;
                const active = idx === heroTabIdx;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    title={cat.badge}
                    aria-label={cat.badge}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setHeroTabIdx(idx)}
                    className={`group relative w-9 h-9 min-[400px]:w-10 min-[400px]:h-10 sm:w-[54px] sm:h-[54px] rounded-[12px] sm:rounded-[16px] flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#4BE8DC] border-[2.5px] sm:border-[3px] border-[#FFFFFF] text-[#0B3558] shadow-[0_10px_28px_rgba(11,53,88,0.18)]'
                        : 'bg-[#FFFFFF]/16 backdrop-blur-sm border-[1.5px] border-[#FFFFFF]/55 text-[#FFFFFF] hover:bg-[#FFFFFF]/26'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={active ? 2 : 1.75} />

                    {/* Hover Category Tooltip (Desktop only to prevent sticky tap tooltips on mobile) */}
                    <span className="hidden sm:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[#0B3558] text-[#FFFFFF] text-[10.5px] font-medium whitespace-nowrap shadow-sm">
                      {cat.badge}
                    </span>

                    {/* Exact White Speech-Tail Connector Bridging Active Icon to Floating Card */}
                    {active && (
                      <motion.svg
                        layoutId="opt4-hero-connector"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        width="34"
                        height="16"
                        viewBox="0 0 34 16"
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-[1px] w-6 h-3 sm:w-[34px] sm:h-[16px]"
                      >
                        <path
                          d="M0 16 C9 16 11 7 12 0 L22 0 C23 7 25 16 34 16 Z"
                          fill="#FFFFFF"
                        />
                      </motion.svg>
                    )}
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next category"
              onClick={() => handleCycleHeroTab(isRtl ? -1 : 1)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/15 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Floating White Interactive Showcase Card with Category Info Left + Webflow-Style Templates Right */}
          <div className="relative z-0 max-w-[1040px] mx-auto bg-[#FFFFFF] rounded-[20px] sm:rounded-[24px] shadow-[0_28px_72px_rgba(11,53,88,0.16)] px-4 py-5 sm:px-10 sm:py-10 text-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center"
              >
                {/* Left Column: Selected Category Info */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0B3558]">
                    <span className="w-6 h-6 rounded-md bg-[#4BE8DC]/35 text-[#0B3558] flex items-center justify-center">
                      <ActiveCategoryIcon className="w-3.5 h-3.5" />
                    </span>
                    <span>{activeCategory.badge}</span>
                    <span className="px-2 py-0.5 rounded bg-[#F1F5F9] text-[#476788] text-[11px] font-medium">
                      {activeCategory.tag}
                    </span>
                  </div>

                  <h2 className="option4-section-heading text-[1.45rem] sm:text-[2.05rem] text-[#0B3558] leading-[1.14] sm:leading-[1.12] tracking-[-0.032em]">
                    {activeCategory.title}
                  </h2>

                  <p className="text-[13.5px] sm:text-sm text-[#476788] leading-relaxed">
                    {activeCategory.description}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          type: 'signup',
                          plan: content.pricing.plans[0].name,
                          source: `Option 4 — ${activeCategory.badge}`,
                        })
                      }
                      className="inline-flex items-center gap-2 py-1.5 text-sm font-medium text-[#0B3558] hover:text-[#006BFF] border-b border-[#0B3558] hover:border-[#006BFF] pb-1 transition-colors cursor-pointer"
                    >
                      <span>{activeCategory.cta}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Right Column: Webflow-Style Storefront Templates Grid (Swipeable Horizontal Strip on Mobile, 3-Col Grid on Desktop) */}
                <div className="lg:col-span-8 min-w-0">
                  <div className="flex sm:grid sm:grid-cols-3 gap-3.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 sm:pb-0 -mx-1 px-1 sm:mx-0 sm:px-0">
                    {activeCategory.templates.map((tpl, tplIdx) => (
                      <motion.button
                        key={tpl.id}
                        type="button"
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.36,
                          delay: tplIdx * 0.07,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ y: -5 }}
                        onClick={() =>
                          onOpenModal({
                            type: 'signup',
                            plan: content.pricing.plans[0].name,
                            source: `Option 4 — ${activeCategory.badge} — ${tpl.name}`,
                          })
                        }
                        className="group w-[72%] min-[460px]:w-[46%] sm:w-auto shrink-0 snap-start text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF] rounded-xl"
                      >
                        <div className="relative aspect-[4/4.2] sm:aspect-[3/3.75] w-full rounded-xl overflow-hidden bg-[#F4F6F9] border border-[#0B3558]/8 shadow-[0_6px_18px_rgba(11,53,88,0.06)] group-hover:shadow-[0_18px_36px_rgba(11,53,88,0.14)] transition-shadow duration-300">
                          <motion.div
                            animate={{ scale: [1, 1.035, 1] }}
                            transition={{
                              duration: 7 + tplIdx * 1.4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="w-full h-full"
                          >
                            <ResilientImage
                              src={tpl.image}
                              alt={tpl.name}
                              fallbackLabel={tpl.name}
                              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.06]"
                            />
                          </motion.div>
                          {tpl.isNew && (
                            <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0B3558]/60 backdrop-blur-md border border-[#FFFFFF]/25 text-[#FFFFFF] text-[10px] font-medium tracking-wide">
                              <Sparkles className="w-2.5 h-2.5 text-[#7DD3FC]" />
                              <span>{isRtl ? 'جديد' : 'NEW'}</span>
                            </span>
                          )}
                        </div>

                        <div className="mt-2.5 flex items-center gap-2.5 px-0.5">
                          <div className="w-7 h-7 rounded-full overflow-hidden border border-[#0B3558]/10 bg-[#F8FAFC] shrink-0">
                            <ResilientImage
                              src={tpl.logo}
                              alt={tpl.studio}
                              fallbackLabel={tpl.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] font-medium text-[#0B3558] leading-tight truncate group-hover:text-[#006BFF] transition-colors">
                              {tpl.name}
                            </p>
                            <p className="text-[11.5px] text-[#476788] leading-tight truncate mt-0.5">
                              {tpl.studio}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: "AI COMMERCE MANAGEMENT" — EXACT CALENDLY 4-CARD EXPANDING ROW
          ==================================================================== */}
      <section id="your-store-steps" className="py-12 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-2xl mx-auto mb-8 sm:mb-12"
          >
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0B1A2B] mb-3">
              {isRtl ? 'كيف تعمل المنصة' : 'HOW IT WORKS'}
            </p>
            <h2 className="option4-section-heading text-[2rem] sm:text-[3.35rem] text-[#0B1A2B] leading-[1.1] sm:leading-[1.08] tracking-[-0.036em] mb-4">
              {isRtl
                ? 'من رابط واحد إلى متجر يبيع خلال دقائق'
                : 'From a link to a selling store in minutes'}
            </h2>
            <p className="text-[14.5px] sm:text-[17px] text-[#476788] leading-[1.55] max-w-[540px] mx-auto mb-6 sm:mb-7">
              {isRtl
                ? 'في أقل من ٥ دقائق، حوّل رابط إنستغرام الخاص بعلامتك إلى متجر إلكتروني متكامل يستقبل الطلبات ويدير المخزون ويخدم عملاءك تلقائياً.'
                : 'In under 5 minutes, turn your Instagram link into a live storefront ready to take orders, manage inventory, and serve customers automatically.'}
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'signup',
                  plan: content.pricing.plans[0].name,
                  source: 'Option 4 How It Works CTA',
                })
              }
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-[#0B1A2B] hover:bg-[#0B3558] text-[#FFFFFF] text-sm font-medium rounded-[10px] transition-colors cursor-pointer"
            >
              {content.pricing.plans[0].cta}
            </button>
          </motion.div>

          {/* Mobile Quick-Switch Step Bar (< lg) */}
          <div
            role="tablist"
            aria-label={isRtl ? 'مراحل إنشاء المتجر' : 'Store setup steps'}
            className="flex lg:hidden items-center justify-center gap-1.5 p-1 bg-[#EAE8E1] rounded-xl max-w-sm mx-auto mb-4"
          >
            {lifecycleStages.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex-1 min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0B3558] shadow-xs'
                      : 'text-[#476788] hover:text-[#0B3558]'
                  }`}
                >
                  {isRtl ? `خطوة ${stage.step}` : `Step ${stage.step}`}
                </button>
              );
            })}
          </div>

          {/* 3-Column Connected Interactive Expanding Cards (Opens Smoothly on Hover, Focus, or Click) */}
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-2.5 items-stretch">
            {lifecycleStages.map((stage, idx) => {
              const isExpanded = idx === activeStageIdx;
              const badgeStyles = [
                'bg-[#DDD6FE] text-[#5B21B6]',
                'bg-[#D9F99D] text-[#3F6212]',
                'bg-[#99F6E4] text-[#0F766E]',
              ];

              return (
                <div
                  key={stage.id}
                  onMouseEnter={() => setActiveStageIdx(idx)}
                  onFocus={() => setActiveStageIdx(idx)}
                  onClick={() => setActiveStageIdx(idx)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageIdx(idx);
                    }
                  }}
                  className={`relative rounded-[24px] cursor-pointer flex flex-col justify-between lg:basis-0 lg:shrink transition-[flex-grow,box-shadow] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[525px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF] ${
                    isExpanded
                      ? 'lg:grow-[2.15] bg-[#FFFFFF] shadow-[0_18px_46px_rgba(11,53,88,0.08)]'
                      : 'lg:grow-[1] bg-[#FFFFFF] hover:bg-[#FFFFFF] shadow-[0_4px_20px_rgba(11,53,88,0.03)]'
                  }`}
                >
                  {/* Curved White Top Bridge Connecting Adjacent Cards (Desktop) */}
                  {idx < lifecycleStages.length - 1 && (
                    <svg
                      width="18"
                      height="34"
                      viewBox="0 0 18 34"
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute top-14 -end-[14px] z-20"
                    >
                      <path
                        d="M0 0 C5 7 13 7 18 0 L18 34 C13 27 5 27 0 34 Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  )}

                  {/* Rounded Clipping Inner Surface */}
                  <div className="relative flex-1 rounded-[24px] overflow-hidden flex flex-col justify-between bg-[#FFFFFF]">
                    {/* Smoothly Crossfading Pastel Aura Wash */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        background:
                          'radial-gradient(70% 60% at 12% 100%, rgba(188, 148, 255, 0.72) 0%, rgba(188, 148, 255, 0) 76%), radial-gradient(66% 58% at 92% 100%, rgba(132, 234, 222, 0.78) 0%, rgba(132, 234, 222, 0) 76%), linear-gradient(180deg, #FFFFFF 45%, rgba(223, 236, 255, 0.65) 75%, rgba(203, 220, 255, 0.85) 100%)',
                      }}
                    />

                    {/* Top Copy & Smooth Grid-Row Timeline Bullets */}
                    <div className="relative z-10 p-5 sm:p-7">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#476788]/65 tabular-nums">
                          {stage.step}
                        </span>
                        {!isExpanded && (
                          <span className="lg:hidden text-[11px] font-medium text-[#006BFF]">
                            {isRtl ? 'اضغط للتفاصيل' : 'Tap to expand'}
                          </span>
                        )}
                      </div>
                      <h3 className="calendly-display text-[1.28rem] sm:text-[1.48rem] font-semibold tracking-[-0.025em] text-[#0B3558] mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-[#476788] leading-relaxed">
                        {stage.summary}
                      </p>

                      {/* Smooth Interruptible CSS Grid Accordion for Timeline Bullets */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity,margin] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? 'grid-rows-[1fr] opacity-100 mt-4 sm:mt-5'
                            : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="relative space-y-2.5 sm:space-y-3 py-0.5">
                            {/* Vertical Timeline Connecting Line */}
                            <span
                              aria-hidden="true"
                              className="absolute top-2.5 bottom-2.5 start-[10.5px] w-[1.5px] bg-[#E2E8F0]"
                            />
                            {stage.bullets.map((b, bIdx) => {
                              const BulletIcon = b.icon;
                              return (
                                <li
                                  key={b.text}
                                  style={{
                                    transitionDelay: isExpanded ? `${70 + bIdx * 50}ms` : '0ms',
                                  }}
                                  className={`relative flex items-center gap-3 text-[13px] font-medium text-[#476788] transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isExpanded
                                      ? 'opacity-100 translate-x-0'
                                      : isRtl
                                        ? 'opacity-0 translate-x-2'
                                        : 'opacity-0 -translate-x-2'
                                  }`}
                                >
                                  <span
                                    className={`relative z-10 w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 ring-2 ring-[#FFFFFF] ${
                                      badgeStyles[bIdx % badgeStyles.length]
                                    }`}
                                  >
                                    <BulletIcon className="w-3 h-3" strokeWidth={2.1} />
                                  </span>
                                  <span>{b.text}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Visual Stage: Smooth Layered Crossfade between Collapsed Wave & Expanded Frosted Card */}
                    <div className="relative mt-auto z-10">
                      {/* Layer A: Collapsed Sculpted Architectural Pastel Ribbon Wave */}
                      <div
                        className={`h-10 sm:h-14 lg:h-[235px] w-full overflow-hidden pointer-events-none select-none transition-[opacity,transform] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? 'hidden lg:block lg:opacity-0 lg:translate-y-5'
                            : 'block opacity-100 translate-y-0'
                        }`}
                      >
                        <svg
                          viewBox="0 0 300 220"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className={`w-full h-full block ${isRtl ? 'scale-x-[-1]' : ''}`}
                        >
                          <defs>
                            <linearGradient id={`opt4-wave-${stage.id}`} x1="0%" y1="0%" x2="85%" y2="100%">
                              {idx === 0 && (
                                <>
                                  <stop offset="0%" stopColor="#E6F4E8" />
                                  <stop offset="55%" stopColor="#E5F1FC" />
                                  <stop offset="100%" stopColor="#F6F7FF" />
                                </>
                              )}
                              {idx === 1 && (
                                <>
                                  <stop offset="0%" stopColor="#EAF4E6" />
                                  <stop offset="55%" stopColor="#F9F3E6" />
                                  <stop offset="100%" stopColor="#F4EDFC" />
                                </>
                              )}
                              {idx === 2 && (
                                <>
                                  <stop offset="0%" stopColor="#ECF4EC" />
                                  <stop offset="55%" stopColor="#F4ECFA" />
                                  <stop offset="100%" stopColor="#E7F5F9" />
                                </>
                              )}
                              {idx === 3 && (
                                <>
                                  <stop offset="0%" stopColor="#EEE9FC" />
                                  <stop offset="55%" stopColor="#E5F1FC" />
                                  <stop offset="100%" stopColor="#E6F7F0" />
                                </>
                              )}
                            </linearGradient>
                            <linearGradient id={`opt4-wave-edge-${stage.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#0B3558" stopOpacity="0.06" />
                              <stop offset="28%" stopColor="#0B3558" stopOpacity="0.015" />
                              <stop offset="100%" stopColor="#0B3558" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {idx === 0 && (
                            <>
                              <path
                                d="M0 10 L48 10 C158 10 214 95 220 220 L124 220 C114 176 68 148 0 148 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                              <path
                                d="M0 10 L48 10 C158 10 214 95 220 220"
                                fill="none"
                                stroke={`url(#opt4-wave-edge-${stage.id})`}
                                strokeWidth="1.5"
                              />
                              <path
                                d="M248 10 L300 10 L300 220 L248 220 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                              <line
                                x1="248"
                                y1="10"
                                x2="300"
                                y2="10"
                                stroke={`url(#opt4-wave-edge-${stage.id})`}
                                strokeWidth="1.5"
                              />
                            </>
                          )}

                          {idx === 1 && (
                            <>
                              <path
                                d="M0 10 L96 10 C200 10 250 95 256 220 L166 220 C156 172 104 146 38 146 L38 220 L0 220 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                              <path
                                d="M0 10 L96 10 C200 10 250 95 256 220"
                                fill="none"
                                stroke={`url(#opt4-wave-edge-${stage.id})`}
                                strokeWidth="1.5"
                              />
                              <path
                                d="M276 112 L300 112 L300 220 L276 220 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                            </>
                          )}

                          {idx === 2 && (
                            <>
                              <path
                                d="M0 120 L68 120 L68 10 L180 10 C268 10 296 86 300 220 L195 220 C186 168 140 144 68 144 L68 220 L0 220 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                              <path
                                d="M68 10 L180 10 C268 10 296 86 300 220"
                                fill="none"
                                stroke={`url(#opt4-wave-edge-${stage.id})`}
                                strokeWidth="1.5"
                              />
                            </>
                          )}

                          {idx === 3 && (
                            <>
                              <path
                                d="M0 10 L145 10 C225 10 278 88 286 220 L0 220 Z"
                                fill={`url(#opt4-wave-${stage.id})`}
                              />
                              <path
                                d="M0 10 L145 10 C225 10 278 88 286 220"
                                fill="none"
                                stroke={`url(#opt4-wave-edge-${stage.id})`}
                                strokeWidth="1.5"
                              />
                            </>
                          )}
                        </svg>
                      </div>

                      {/* Layer B: Expanded Frosted Card (Layered cleanly at bottom on lg: for instant 60fps crossfade) */}
                      <div
                        className={`lg:absolute lg:inset-x-0 lg:bottom-0 px-4 sm:px-6 pb-4 sm:pb-6 pt-2 transition-[opacity,transform] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? 'block opacity-100 translate-y-0 scale-100 lg:delay-[70ms]'
                            : 'hidden lg:block lg:opacity-0 lg:translate-y-6 lg:scale-[0.96] lg:pointer-events-none lg:delay-0'
                        }`}
                      >
                        <div className="relative bg-[#FFFFFF]/48 backdrop-blur-md p-2 rounded-[20px] shadow-[0_16px_40px_rgba(11,53,88,0.12)] border border-[#FFFFFF]/80">
                          {/* Step-Specific Floating App Icon Tiles */}
                          {stage.id === 'ig-link' && (
                            <>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -5, 0], rotate: [0, -3, 0] }}
                                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -top-4 end-10 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 flex items-center justify-center z-20"
                              >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                  <defs>
                                    <linearGradient id="opt4-badge-ig" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                                      <stop offset="0%" stopColor="#F58529" />
                                      <stop offset="40%" stopColor="#DD2A7B" />
                                      <stop offset="100%" stopColor="#515BD4" />
                                    </linearGradient>
                                  </defs>
                                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#opt4-badge-ig)" strokeWidth="2.1" />
                                  <circle cx="12" cy="12" r="4.2" stroke="url(#opt4-badge-ig)" strokeWidth="2.1" />
                                  <circle cx="17.3" cy="6.7" r="1.2" fill="url(#opt4-badge-ig)" />
                                </svg>
                              </motion.div>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -4, 0], rotate: [0, 4, 0] }}
                                transition={{ duration: 4.1, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="hidden sm:flex absolute top-8 -end-3 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 items-center justify-center z-20"
                              >
                                <Sparkles className="w-4.5 h-4.5 text-[#7C3AED]" strokeWidth={2.1} />
                              </motion.div>

                              <div className="bg-[#FFFFFF] rounded-[14px] p-3.5 border border-[#0B3558]/6 text-[12px] space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#0B3558]/10 text-[11px] font-medium text-[#0B3558]">
                                    <span className="w-4 h-4 rounded-full overflow-hidden shrink-0">
                                      <ResilientImage
                                        src={content.designs.showcases[0].image}
                                        alt="Noor Atelier"
                                        fallbackLabel="NA"
                                        className="w-full h-full object-cover"
                                      />
                                    </span>
                                    <span dir="ltr">@noor.atelier</span>
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-medium">
                                    {isRtl ? '٤٢ منشور مستورد' : '42 posts synced'}
                                  </span>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                  {[
                                    content.designs.showcases[0],
                                    content.designs.showcases[1],
                                    content.designs.showcases[3],
                                  ].map((item, thumbIdx) => (
                                    <div
                                      key={item.storeName}
                                      style={{
                                        transitionDelay: isExpanded ? `${110 + thumbIdx * 65}ms` : '0ms',
                                      }}
                                      className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-[#F4F6F9] border border-[#0B3558]/8 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isExpanded
                                          ? 'opacity-100 translate-y-0 scale-100'
                                          : 'opacity-0 translate-y-3 scale-95'
                                      }`}
                                    >
                                      <motion.div
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{
                                          duration: 5.5 + thumbIdx * 1.1,
                                          repeat: Infinity,
                                          ease: 'easeInOut',
                                        }}
                                        className="w-full h-full"
                                      >
                                        <ResilientImage
                                          src={item.image}
                                          alt={item.storeName}
                                          fallbackLabel={item.storeName}
                                          className="w-full h-full object-cover"
                                        />
                                      </motion.div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex items-center justify-between pt-0.5 text-[11px] text-[#476788]">
                                  <span>{isRtl ? 'هوية العلامة ولوحة الألوان جاهزة' : 'Style & palette extracted'}</span>
                                  <span className="inline-flex items-center gap-1">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#0B3558]" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#4BE8DC]" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8D8C8]" />
                                  </span>
                                </div>
                              </div>
                            </>
                          )}

                          {stage.id === 'ai-chat' && (
                            <>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -5, 0], rotate: [0, -3, 0] }}
                                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -top-4 end-10 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 flex items-center justify-center z-20"
                              >
                                <MessageSquare className="w-4.5 h-4.5 text-[#006BFF]" strokeWidth={2.1} />
                              </motion.div>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -4, 0], rotate: [0, 4, 0] }}
                                transition={{ duration: 4.1, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="hidden sm:flex absolute top-8 -end-3 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 items-center justify-center z-20"
                              >
                                <Palette className="w-4.5 h-4.5 text-[#0D9488]" strokeWidth={2.1} />
                              </motion.div>

                              <div className="bg-[#FFFFFF] rounded-[14px] p-3.5 border border-[#0B3558]/6 text-[12px] space-y-2.5">
                                <div
                                  style={{ transitionDelay: isExpanded ? '100ms' : '0ms' }}
                                  className={`flex items-center justify-end transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isExpanded
                                      ? 'opacity-100 translate-x-0'
                                      : isRtl
                                        ? 'opacity-0 -translate-x-3'
                                        : 'opacity-0 translate-x-3'
                                  }`}
                                >
                                  <span className="inline-block px-3 py-1.5 rounded-2xl rounded-ee-sm bg-[#EBF3FF] text-[#0B3558] text-[11.5px] font-medium">
                                    {isRtl
                                      ? 'حدّث الألوان للرملي وأضف شحن مجاني للخليج'
                                      : 'Update theme to sand & add free GCC shipping'}
                                  </span>
                                </div>

                                <div
                                  style={{ transitionDelay: isExpanded ? '180ms' : '0ms' }}
                                  className={`flex items-start gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0B3558]/8 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                                  }`}
                                >
                                  <span className="w-6 h-6 rounded-full bg-[#DDD6FE] text-[#5B21B6] flex items-center justify-center shrink-0 mt-0.5">
                                    <Sparkles className="w-3 h-3" />
                                  </span>
                                  <div className="min-w-0 flex-1 space-y-1">
                                    <p className="text-[11.5px] font-medium text-[#0B3558] leading-snug">
                                      {isRtl
                                        ? 'تم التطبيق فوراً: لون رملي + شحن مجاني مفعّل'
                                        : 'Updated live: Sand theme & free GCC shipping active'}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                                      <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] font-medium">
                                        {isRtl ? 'الألوان ✓' : 'Colors ✓'}
                                      </span>
                                      <span className="px-2 py-0.5 rounded bg-[#E0F2FE] text-[#0284C7] font-medium">
                                        {isRtl ? 'الشحن ✓' : 'Shipping ✓'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}

                          {stage.id === 'store-ready' && (
                            <>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -5, 0], rotate: [0, -3, 0] }}
                                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -top-4 end-10 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 flex items-center justify-center z-20"
                              >
                                <CreditCard className="w-4.5 h-4.5 text-[#059669]" strokeWidth={2.1} />
                              </motion.div>
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: [0, -4, 0], rotate: [0, 4, 0] }}
                                transition={{ duration: 4.1, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                                className="hidden sm:flex absolute top-8 -end-3 w-10 h-10 rounded-[13px] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(11,53,88,0.14)] border border-[#0B3558]/6 items-center justify-center z-20"
                              >
                                <ShoppingBag className="w-4.5 h-4.5 text-[#006BFF]" strokeWidth={2.1} />
                              </motion.div>

                              <div className="bg-[#FFFFFF] rounded-[14px] p-3.5 border border-[#0B3558]/6 text-[12px] space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-[#0B3558]/10">
                                      <ResilientImage
                                        src={content.designs.showcases[0].image}
                                        alt={stage.toName}
                                        fallbackLabel={stage.toName}
                                        className="w-full h-full object-cover"
                                      />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-[11.5px] font-medium text-[#0B3558] truncate">
                                        {isRtl ? 'نور أتيليه · مباشر' : 'Noor Atelier · Live'}
                                      </p>
                                      <p className="text-[10px] text-[#476788]" dir="ltr">
                                        nooratelier.store
                                      </p>
                                    </div>
                                  </div>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-medium shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                                    <span>{isRtl ? 'جاهز < ٥ د' : 'Live < 5m'}</span>
                                  </span>
                                </div>

                                <div
                                  style={{ transitionDelay: isExpanded ? '140ms' : '0ms' }}
                                  className={`flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0B3558]/8 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p className="text-[11.5px] font-medium text-[#0B3558] truncate">
                                      {isRtl ? 'طلب جديد #JR-4821 · قطعتان' : 'Order #JR-4821 · 2 items'}
                                    </p>
                                    <p className="text-[10px] text-[#476788]">
                                      {isRtl ? 'تحديث تلقائي للمخزون والشحن' : 'Inventory synced · Ready to ship'}
                                    </p>
                                  </div>
                                  <span className="text-[11.5px] font-semibold text-[#006BFF] tabular-nums shrink-0" dir="ltr">
                                    $148.00
                                  </span>
                                </div>

                                <div className="flex items-center justify-between text-[10.5px] text-[#476788]">
                                  <span>{isRtl ? 'المخزون متزامن تلقائياً' : 'Inventory auto-synced'}</span>
                                  <span className="font-medium text-[#0B3558]">
                                    {isRtl ? 'دعم AI ٢٤/٧' : 'AI Support 24/7'}
                                  </span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
