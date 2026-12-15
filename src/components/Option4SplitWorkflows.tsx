import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Boxes,
  Camera,
  Check,
  ClipboardList,
  Coins,
  CreditCard,
  Globe,
  Image as ImageIcon,
  Languages,
  Layers,
  Link2,
  Palette,
  PenLine,
  Search,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  Truck,
} from 'lucide-react';
import type { Locale, ModalKind, SiteContent } from '../data/jaraContent';
import { ResilientImage } from './ResilientImage';

interface Option4SplitWorkflowsProps {
  locale: Locale;
  content: SiteContent;
  onOpenModal: (modal: ModalKind) => void;
}

export function Option4SplitWorkflows({
  locale,
  content,
  onOpenModal,
}: Option4SplitWorkflowsProps) {
  const isRtl = locale === 'ar';

  const [storeIdx, setStoreIdx] = useState(0);
  const [salesIdx, setSalesIdx] = useState(0);
  const [opsIdx, setOpsIdx] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState<'SAR' | 'AED' | 'KWD'>('SAR');
  const [selectedThemeIdx, setSelectedThemeIdx] = useState(0);
  const [selectedCarrier, setSelectedCarrier] = useState<'Aramex' | 'DHL' | 'SMSA'>('Aramex');
  const [orderFilter, setOrderFilter] = useState<'all' | 'preparing' | 'shipped'>('all');

  const storeFeatures: {
    id: string;
    Icon: typeof Camera;
    title: string;
    desc: string;
    isNew?: boolean;
  }[] = isRtl
    ? [
        {
          id: 'ig-import',
          Icon: Camera,
          title: 'استيراد المنتجات من إنستغرام',
          desc: 'أضف رابط إنستغرام الخاص بك وستسحب جارة صورك ومنتجاتك وأسلوب علامتك لإنشاء مسودة متجر متكاملة في ثوانٍ.',
        },
        {
          id: 'smart-copy',
          Icon: PenLine,
          title: 'أوصاف منتجات ذكية',
          desc: 'يكتب الذكاء الاصطناعي نصوصاً تسويقية تجذب العملاء بالعربية والإنجليزية ومهيأة لمحركات البحث SEO.',
        },
        {
          id: 'image-enhance',
          Icon: ImageIcon,
          title: 'تحسين الصور بالذكاء الاصطناعي',
          desc: 'حوّل صور الجوال العادية إلى لقطات استوديو احترافية ونظيفة بنقرة واحدة. دون الحاجة لمصوّر!',
        },
        {
          id: 'translation',
          Icon: Languages,
          title: 'ترجمة فورية شاملة',
          desc: 'ترجم متجرك بالكامل بضغطة زر واحدة. العربية والإنجليزية وأي لغة أخرى تحتاجها.',
        },
        {
          id: 'analytics',
          Icon: BarChart3,
          title: 'تقارير العملاء والتحليلات',
          desc: 'تابع مبيعاتك والمنتجات الأعلى أداءً لتعرف ما ينجح مع عملائك وما يحتاج إلى تحسين.',
        },
        {
          id: 'agent-mode',
          Icon: Bot,
          title: 'وضع المساعد الذكي (وضع الوكيل)',
          desc: 'تحدث مع مساعديك الأذكياء لتنفيذ مهام المتجر مثل ترتيب المنتجات أو تعديل التصميم أو ضبط الشحن.',
          isNew: true,
        },
      ]
    : [
        {
          id: 'ig-import',
          Icon: Camera,
          title: 'Instagram Product Import',
          desc: 'Drop your Instagram link and JARA pulls your photos, products, and style to create a full store draft in seconds.',
        },
        {
          id: 'smart-copy',
          Icon: PenLine,
          title: 'Smart Product Descriptions',
          desc: 'AI writes copy that sells and attracts customers in Arabic and English, optimized for SEO.',
        },
        {
          id: 'image-enhance',
          Icon: ImageIcon,
          title: 'Smart Image Enhancement',
          desc: 'Turn phone photos into clean, professional studio shots with one tap. No photographer needed!',
        },
        {
          id: 'translation',
          Icon: Languages,
          title: 'Instant Translation',
          desc: 'Translate your entire store with a single tap. Arabic, English, and any language you need.',
        },
        {
          id: 'analytics',
          Icon: BarChart3,
          title: 'Customer Reports & Analytics',
          desc: "See your sales and top-performing products so you know what's working and what needs adjusting.",
        },
        {
          id: 'agent-mode',
          Icon: Bot,
          title: 'AI Assistant Mode (Agent Mode)',
          desc: 'Chat with your assistants to handle store tasks like organizing products, adjusting design, or configuring shipping.',
          isNew: true,
        },
      ];

  const salesGrowthItems: {
    id: 'personalization' | 'themes' | 'multi-currency' | 'odoo' | 'seo' | 'arabic';
    Icon: typeof Target;
    title: string;
    desc: string;
    isCore?: boolean;
  }[] = isRtl
    ? [
        {
          id: 'personalization',
          Icon: Target,
          title: 'تخصيص ذكي لتجربة العميل',
          desc: 'كل زائر يرى منتجات تناسب ذوقه وسجل تصفحه. ملاءمة أعلى تعني مبيعات أكثر.',
          isCore: true,
        },
        {
          id: 'themes',
          Icon: Palette,
          title: 'ثيمات متاجر احترافية',
          desc: 'اختر من مكتبة تصاميم متاجر مبنية خصيصاً للعلامات الخليجية وقابلة للتخصيص بالكامل لهويتك.',
        },
        {
          id: 'multi-currency',
          Icon: Coins,
          title: 'دعم تعدد العملات',
          desc: 'دعم كامل لعملات دول الخليج مع تحويل تلقائي للأسعار أمام عملائك.',
        },
        {
          id: 'odoo',
          Icon: Link2,
          title: 'ربط مباشر مع Odoo',
          desc: 'زامن متجرك الإلكتروني مع أودو لتوحيد المخزون وتقارير المبيعات والمحاسبة في مكان واحد.',
        },
        {
          id: 'seo',
          Icon: Search,
          title: 'تهيئة متكاملة لمحركات البحث',
          desc: 'نظّم عناوين منتجاتك وأوصافها وروابطها بسهولة ليصل إليك عملاؤك عبر Google.',
        },
        {
          id: 'arabic',
          Icon: Globe,
          title: 'عربي بالكامل',
          desc: 'مبني من الأساس للتاجر العربي بخطوط أنيقة وتجربة استخدام سلسة من اليمين إلى اليسار.',
        },
      ]
    : [
        {
          id: 'personalization',
          Icon: Target,
          title: 'Smart Customer Personalization',
          desc: 'Every visitor sees products tailored to their taste and browsing behavior. Higher relevance means more sales.',
          isCore: true,
        },
        {
          id: 'themes',
          Icon: Palette,
          title: 'Premium Store Themes',
          desc: 'Choose from a library of store designs built specifically for GCC brands, fully customizable to match your identity.',
        },
        {
          id: 'multi-currency',
          Icon: Coins,
          title: 'Multi-Currency',
          desc: 'Full support for GCC currencies with automatic conversion for your customers.',
        },
        {
          id: 'odoo',
          Icon: Link2,
          title: 'Odoo Integration',
          desc: 'Sync your online store with Odoo to unify your inventory, sales reports, and accounting in one place.',
        },
        {
          id: 'seo',
          Icon: Search,
          title: 'Search Engine Friendly',
          desc: 'Easily organize your product titles, descriptions, and links so your customers can find you on Google.',
        },
        {
          id: 'arabic',
          Icon: Globe,
          title: 'Fully Arabic',
          desc: 'Built from the ground up for Arab merchants. Beautiful fonts and a familiar, clean right-to-left experience.',
        },
      ];

  const operationsItems: {
    id: 'shipping' | 'inventory' | 'fulfillment' | 'gateways' | 'coupons' | 'domain';
    Icon: typeof Truck;
    title: string;
    desc: string;
    isCore?: boolean;
  }[] = isRtl
    ? [
        {
          id: 'shipping',
          Icon: Truck,
          title: 'الشحن الخليجي والدولي',
          desc: 'اضبط خيارات الشحن لجميع أسواق الخليج مع الربط المباشر بشركات النقل وإشعارات العملاء التلقائية.',
          isCore: true,
        },
        {
          id: 'inventory',
          Icon: Boxes,
          title: 'إدارة المخزون والكميات',
          desc: 'راقب مخزونك، وفعّل تنبيهات انخفاض الكمية، وأدر جميع المقاسات والأصناف من لوحة واحدة.',
        },
        {
          id: 'fulfillment',
          Icon: ClipboardList,
          title: 'تجهيز وتتبع الطلبات',
          desc: 'اعرض وتابع وجهّز جميع طلباتك في مكان واحد مع الفرز حسب الحالة أو التاريخ أو نوع المنتج.',
        },
        {
          id: 'gateways',
          Icon: CreditCard,
          title: 'بوابات الدفع المحلية',
          desc: 'اربط أشهر بوابات الدفع الخليجية لقبول فيزا وماستركارد ومدى والبطاقات المحلية بسهولة.',
        },
        {
          id: 'coupons',
          Icon: Tag,
          title: 'الكوبونات والخصومات',
          desc: 'أنشئ أكواد خصم، وعروضاً بنسب مئوية، وحملات مؤقتة لرفع المبيعات ومكافأة عملائك.',
        },
        {
          id: 'domain',
          Icon: Globe,
          title: 'نطاق خاص بعلامتك',
          desc: 'اربط نطاقك الخاص (مثل brand.com) ليصل إليك العملاء مباشرة ويثقوا بهوية متجرك.',
        },
      ]
    : [
        {
          id: 'shipping',
          Icon: Truck,
          title: 'GCC & Global Shipping',
          desc: 'Set up shipping options for all GCC markets with carrier integrations and automatic customer notifications.',
          isCore: true,
        },
        {
          id: 'inventory',
          Icon: Boxes,
          title: 'Inventory & Stock Management',
          desc: 'Track your stock, set low-quantity alerts, and manage all variants and sizes from a single dashboard.',
        },
        {
          id: 'fulfillment',
          Icon: ClipboardList,
          title: 'Order Fulfillment',
          desc: 'View, track, and prepare all orders in one place. Filter by status, date, or product type.',
        },
        {
          id: 'gateways',
          Icon: CreditCard,
          title: 'Local Payment Gateways',
          desc: 'Connect popular GCC payment gateways to accept Visa, Mastercard, and local cards.',
        },
        {
          id: 'coupons',
          Icon: Tag,
          title: 'Coupons & Discounts',
          desc: 'Create discount codes, percentage sales, or limited-time offers to boost sales and reward your customers.',
        },
        {
          id: 'domain',
          Icon: Globe,
          title: 'Custom Domain',
          desc: 'Connect your own domain (e.g. brand.com) so customers reach you directly and trust your brand.',
        },
      ];

  const activeStoreFeature = storeFeatures[storeIdx] || storeFeatures[0];
  const activeSalesItem = salesGrowthItems[salesIdx] || salesGrowthItems[0];
  const activeOpsItem = operationsItems[opsIdx] || operationsItems[0];

  return (
    <div className="bg-[#FAF9F6]">
      {/* ====================================================================
          SPLIT 1: AI FEATURES (Editorial Serif Title + Tall Sky-Blue Stage)
          ==================================================================== */}
      <section id="solutions" className="py-14 sm:py-24">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0B1A2B] mb-3.5 sm:mb-4">
                <span className="w-6 h-6 rounded-full bg-[#6AA8FF] text-[#0B1A2B] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>{isRtl ? 'مزايا الذكاء الاصطناعي' : 'AI Features'}</span>
              </div>

              <h2 className="option4-editorial-title text-[1.95rem] sm:text-[3.15rem] text-[#0B1A2B] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] mb-6 sm:mb-9">
                {isRtl
                  ? 'أدوات ذكاء اصطناعي تبني وتنمّي متجرك'
                  : 'AI features built to power your entire store'}
              </h2>

              <div className="divide-y divide-[#0B1A2B]/12 border-t border-b border-[#0B1A2B]/12">
                {storeFeatures.map((item, idx) => {
                  const Icon = item.Icon;
                  const active = idx === storeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStoreIdx(idx)}
                      className="w-full py-3.5 sm:py-4.5 text-start transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/35 group-hover:text-[#0B1A2B]/65'
                            }`}
                          />
                          <span
                            className={`text-[14.5px] sm:text-[16px] font-medium leading-snug transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/40 group-hover:text-[#0B1A2B]/75'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.isNew && (
                            <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] text-[10.5px] font-medium shrink-0">
                              {isRtl ? 'جديد' : 'New'}
                            </span>
                          )}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'border-[#0B1A2B]/20 text-[#0B1A2B] bg-[#FFFFFF]'
                              : 'border-[#0B1A2B]/10 text-[#0B1A2B]/30'
                          }`}
                        >
                          <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
                        </span>
                      </div>
                      {active && (
                        <p className="mt-2.5 ps-7 text-[13.5px] sm:text-[14px] text-[#476788] leading-[1.6]">
                          {item.desc}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[radial-gradient(70%_60%_at_50%_46%,rgba(224,244,255,0.92)_0%,rgba(166,222,255,0.52)_44%,transparent_78%),linear-gradient(155deg,#66AEFF_0%,#4898FF_45%,#2A80FF_100%)] p-3.5 sm:p-10 lg:p-12 min-h-[340px] sm:min-h-[540px] lg:min-h-[570px] flex items-center justify-center">
                {/* Subtle vertical ribbon bars behind the centered card */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: [0, 15, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-x-6 top-1/2 -translate-y-1/2 h-40 opacity-65"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.26) 0px, rgba(255,255,255,0.26) 6px, transparent 6px, transparent 15px)',
                  }}
                />

                {/* Soft frosted glass outer halo */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full max-w-[475px] p-2 sm:p-3 rounded-[20px] sm:rounded-[26px] bg-[#FFFFFF]/28 backdrop-blur-md border border-[#FFFFFF]/45 shadow-[0_24px_60px_rgba(11,53,88,0.14)]"
                >
                  <div className="bg-[#FFFFFF] rounded-[14px] sm:rounded-[18px] p-4 sm:p-8 shadow-[0_10px_28px_rgba(11,53,88,0.08)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStoreFeature.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        {activeStoreFeature.id === 'ig-import' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <div className="flex items-center gap-2.5">
                                <span className="w-7 h-7 rounded-lg bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                                  <Camera className="w-4 h-4" />
                                </span>
                                <span className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#0B1A2B]" dir="ltr">
                                  @noor.atelier
                                </span>
                              </div>
                              <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11.5px] font-medium">
                                {isRtl ? 'مسودة متجر جاهزة' : 'Store Draft Ready'}
                              </span>
                            </div>

                            <div className="flex sm:grid sm:grid-cols-3 gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
                              {[
                                content.designs.showcases[0],
                                content.designs.showcases[1],
                                content.designs.showcases[3],
                              ].map((item, i) => (
                                <motion.div
                                  key={item.storeName}
                                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  transition={{
                                    duration: 0.36,
                                    delay: i * 0.08,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  whileHover={{ y: -3 }}
                                  className="w-[43%] min-[420px]:w-[36%] sm:w-auto shrink-0 snap-start rounded-xl overflow-hidden border border-[#0B1A2B]/10 bg-[#F8FAFC] shadow-xs"
                                >
                                  <div className="aspect-[3/3.4] overflow-hidden">
                                    <motion.div
                                      animate={{ scale: [1, 1.05, 1] }}
                                      transition={{
                                        duration: 6 + i * 1.2,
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
                                  <div className="p-2.5">
                                    <p className="text-[11.5px] font-medium text-[#0B1A2B] truncate">
                                      {i === 0
                                        ? isRtl
                                          ? 'معطف كتان'
                                          : 'Linen Coat'
                                        : i === 1
                                          ? isRtl
                                            ? 'سيروم نباتي'
                                            : 'Oil Serum'
                                          : isRtl
                                            ? 'ساعة ذهبية'
                                            : 'Gold Watch'}
                                    </p>
                                    <p className="text-[10.5px] text-[#476788] tabular-nums mt-0.5" dir="ltr">
                                      {i === 0 ? '$145' : i === 1 ? '$68' : '$220'}
                                    </p>
                                  </div>
                                </motion.div>
                              ))}
                            </div>

                            <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-[#F4F8FB] border border-[#0B1A2B]/8 text-[12.5px]">
                              <span className="text-[#476788] font-medium">
                                {isRtl ? 'تم سحب الصور والأسلوب والأسعار' : 'Photos, style & 42 products synced'}
                              </span>
                              <ArrowRight className={`w-4 h-4 text-[#006BFF] ${isRtl ? 'rotate-180' : ''}`} />
                            </div>
                          </div>
                        )}

                        {activeStoreFeature.id === 'smart-copy' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#0B1A2B]">
                                {isRtl ? 'مولّد الأوصاف الذكي' : 'AI SEO Copywriter'}
                              </h3>
                              <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11.5px] font-medium tabular-nums">
                                SEO 98/100
                              </span>
                            </div>

                            <div className="rounded-xl overflow-hidden border border-[#0B1A2B]/10 bg-[#F8FAFC]">
                              <div className="aspect-[16/9] overflow-hidden">
                                <motion.div
                                  initial={{ scale: 1.07 }}
                                  animate={{ scale: [1, 1.04, 1] }}
                                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                                  className="w-full h-full"
                                >
                                  <ResilientImage
                                    src={content.designs.showcases[1].image}
                                    alt={content.designs.showcases[1].storeName}
                                    fallbackLabel="Serum"
                                    className="w-full h-full object-cover"
                                  />
                                </motion.div>
                              </div>
                              <div className="p-4">
                                <p className="text-[14px] font-medium text-[#0B1A2B]">
                                  {isRtl ? 'سيروم أورورا النباتي ٣٠ مل' : 'Aurora Botanical Serum 30ml'}
                                </p>
                                <p className="text-[12.5px] text-[#476788] mt-1.5 leading-relaxed">
                                  {isRtl
                                    ? 'تركيبة نباتية سريعة الامتصاص تمنح إشراقة طبيعية وترطيباً عميقاً طوال اليوم.'
                                    : 'Lightweight botanical formula crafted for radiant hydration, barrier repair, and daily glow.'}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                              {[
                                { label: 'EN + AR', cls: 'bg-[#EBF3FF] text-[#006BFF]' },
                                { label: isRtl ? 'كلمات مفتاحية SEO' : 'SEO Keywords', cls: 'bg-[#F4F8FB] text-[#476788]' },
                                { label: isRtl ? 'جاهز للنشر' : 'High Converting', cls: 'bg-[#ECFDF5] text-[#059669]' },
                              ].map((tag, tagIdx) => (
                                <motion.span
                                  key={tag.label}
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.25, delay: 0.1 + tagIdx * 0.08 }}
                                  className={`px-3 py-1 rounded-md font-medium ${tag.cls}`}
                                >
                                  {tag.label}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeStoreFeature.id === 'image-enhance' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#0B1A2B]">
                                {isRtl ? 'تحويل الصور للاستوديو' : 'One-Tap Studio Shot'}
                              </h3>
                              <span className="px-2.5 py-1 rounded-md bg-[#EBF3FF] text-[#006BFF] text-[11.5px] font-medium">
                                AI Studio
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3.5">
                              <motion.div
                                initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                                className="relative aspect-[4/4.3] rounded-xl overflow-hidden border border-[#0B1A2B]/10 bg-[#E2E8F0]"
                              >
                                <ResilientImage
                                  src={content.designs.showcases[3].image}
                                  alt="Phone Photo"
                                  fallbackLabel="Before"
                                  className="w-full h-full object-cover brightness-75 saturate-75 contrast-90"
                                />
                                <span className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-md bg-[#0B1A2B]/75 text-[#FFFFFF] text-[11px] font-medium">
                                  {isRtl ? 'صورة جوال' : 'Phone Shot'}
                                </span>
                              </motion.div>

                              <motion.div
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.36, delay: 0.12 }}
                                className="relative aspect-[4/4.3] rounded-xl overflow-hidden border-2 border-[#006BFF] shadow-[0_10px_24px_rgba(0,107,255,0.18)] bg-[#FFFFFF]"
                              >
                                <motion.div
                                  animate={{ scale: [1, 1.05, 1] }}
                                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                  className="w-full h-full"
                                >
                                  <ResilientImage
                                    src={content.designs.showcases[3].image}
                                    alt="Studio Shot"
                                    fallbackLabel="Studio"
                                    className="w-full h-full object-cover brightness-105 contrast-105 saturate-110"
                                  />
                                </motion.div>
                                {/* Animated AI studio sheen sweep */}
                                <motion.div
                                  aria-hidden="true"
                                  animate={{ x: ['-120%', '140%'] }}
                                  transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
                                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFFFFF]/35 to-transparent -skew-x-12"
                                />
                                <span className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-md bg-[#006BFF] text-[#FFFFFF] text-[11px] font-medium inline-flex items-center gap-1">
                                  <Sparkles className="w-3 h-3" />
                                  <span>{isRtl ? 'جودة استوديو' : 'Studio AI'}</span>
                                </span>
                              </motion.div>
                            </div>

                            <p className="text-[12.5px] text-[#476788] bg-[#F4F8FB] rounded-xl px-3.5 py-3 border border-[#0B1A2B]/8">
                              {isRtl
                                ? 'تم ضبط الإضاءة وإزالة التشويش الخلفي تلقائياً بنقرة واحدة.'
                                : 'Lighting balanced, shadows cleaned & studio backdrop refined automatically.'}
                            </p>
                          </div>
                        )}

                        {activeStoreFeature.id === 'translation' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#0B1A2B]">
                                {isRtl ? 'ترجمة المتجر الفورية' : '1-Click Store Translation'}
                              </h3>
                              <span className="px-2.5 py-1 rounded-md bg-[#EBF3FF] text-[#006BFF] text-[11.5px] font-medium">
                                EN ↔ AR
                              </span>
                            </div>

                            <div className="rounded-xl overflow-hidden border border-[#0B1A2B]/10 bg-[#F8FAFC]">
                              <div className="aspect-[16/9] overflow-hidden">
                                <motion.div
                                  animate={{ scale: [1, 1.045, 1] }}
                                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                                  className="w-full h-full"
                                >
                                  <ResilientImage
                                    src={content.designs.showcases[4].image}
                                    alt={content.designs.showcases[4].storeName}
                                    fallbackLabel="Home"
                                    className="w-full h-full object-cover"
                                  />
                                </motion.div>
                              </div>
                              <div className="p-4 space-y-2.5">
                                <motion.div
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.25, delay: 0.08 }}
                                  className="flex items-center justify-between gap-2"
                                  dir="ltr"
                                >
                                  <span className="px-2 py-0.5 rounded bg-[#E2E8F0] text-[11px] font-medium text-[#0B1A2B]">
                                    EN
                                  </span>
                                  <span className="text-[13px] font-medium text-[#0B1A2B] truncate">
                                    Sculpted Stoneware Vase · $85
                                  </span>
                                </motion.div>
                                <div className="border-t border-[#0B1A2B]/8" />
                                <motion.div
                                  initial={{ opacity: 0, x: 8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.25, delay: 0.18 }}
                                  className="flex items-center justify-between gap-2"
                                  dir="rtl"
                                >
                                  <span className="px-2 py-0.5 rounded bg-[#EBF3FF] text-[11px] font-medium text-[#006BFF]">
                                    AR
                                  </span>
                                  <span className="text-[13px] font-medium text-[#0B1A2B] truncate">
                                    مزهرية خزفية معمارية · ٨٥$
                                  </span>
                                </motion.div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-[12px] text-[#476788]">
                              <span>{isRtl ? 'متوفر بأكثر من ١٥ لغة' : '15+ storefront languages supported'}</span>
                              <span className="text-[#059669] font-medium inline-flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" />
                                <span>{isRtl ? 'RTL جاهز' : 'RTL Ready'}</span>
                              </span>
                            </div>
                          </div>
                        )}

                        {activeStoreFeature.id === 'analytics' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <div>
                                <p className="text-[12px] text-[#476788]">
                                  {isRtl ? 'إجمالي المبيعات الشهرية' : 'Monthly Store Revenue'}
                                </p>
                                <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#0B1A2B] tabular-nums" dir="ltr">
                                  $14,820
                                </h3>
                              </div>
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[12px] font-medium tabular-nums">
                                <TrendingUp className="w-3.5 h-3.5" />
                                <span>+34%</span>
                              </span>
                            </div>

                            <div className="flex items-end justify-between gap-2.5 h-32 px-4 pt-5 pb-2.5 rounded-xl bg-[#F4F8FB] border border-[#0B1A2B]/8">
                              {[42, 58, 48, 72, 66, 88, 96].map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                                  <motion.div
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{
                                      duration: 0.45,
                                      delay: i * 0.05,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className={`w-full rounded-t-md ${
                                      i === 6 ? 'bg-[#006BFF]' : 'bg-[#006BFF]/30'
                                    }`}
                                    style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                                  />
                                </div>
                              ))}
                            </div>

                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.2 }}
                              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                  <ResilientImage
                                    src={content.designs.showcases[2].image}
                                    alt="Top Product"
                                    fallbackLabel="Top"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[13px] font-medium text-[#0B1A2B] truncate">
                                    {isRtl ? 'الأكثر مبيعاً · إكسسوار تقني' : 'Top Seller · Studio Headphone'}
                                  </p>
                                  <p className="text-[11.5px] text-[#476788]">
                                    {isRtl ? '١٢٨ طلب هذا الشهر' : '128 orders this month'}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[13px] font-semibold text-[#006BFF] tabular-nums shrink-0" dir="ltr">
                                $4,920
                              </span>
                            </motion.div>
                          </div>
                        )}

                        {activeStoreFeature.id === 'agent-mode' && (
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                              <div className="flex items-center gap-2.5">
                                <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                  <Bot className="w-4 h-4" />
                                </span>
                                <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#0B1A2B]">
                                  {isRtl ? 'وضع الوكيل الذكي' : 'Agent Mode'}
                                </h3>
                              </div>
                              <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11.5px] font-medium">
                                {isRtl ? 'مفعّل' : 'Active'}
                              </span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-[#EBF3FF]/75 border border-[#006BFF]/15 text-[13px] text-[#0B1A2B] leading-relaxed">
                              {isRtl
                                ? '«رتّب مجموعة الشتاء، حدّث التصميم للرملي، وفعّل الشحن السريع»'
                                : '“Organize winter arrivals, adjust palette to sand & set up express shipping.”'}
                            </div>

                            <div className="space-y-2.5">
                              {[
                                isRtl ? 'تم تصنيف ١٨ منتجاً في الواجهة' : '18 products organized into collection',
                                isRtl ? 'تم تطبيق ألوان الهوية الرملية' : 'Storefront theme & colors updated',
                                isRtl ? 'تم تفعيل مناطق الشحن السريع' : 'Express courier shipping configured',
                              ].map((task, taskIdx) => (
                                <motion.div
                                  key={task}
                                  initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.28, delay: 0.08 + taskIdx * 0.1 }}
                                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8 text-[12.5px] text-[#0B1A2B]"
                                >
                                  <span className="w-6 h-6 rounded-full bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                                    <Check className="w-3.5 h-3.5" />
                                  </span>
                                  <span className="truncate font-medium">{task}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SPLIT 2: SALES & GROWTH (Periwinkle-Warm Gradient Left, Accordion Right)
          ==================================================================== */}
      <section id="option4-ai" className="py-14 sm:py-22">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#B8D4FF] via-[#E8EEFF] to-[#FFE1C4] p-3.5 sm:p-10 lg:p-12 min-h-[340px] sm:min-h-[540px] flex flex-col justify-center">
                <motion.div
                  aria-hidden="true"
                  animate={{ x: [0, -15, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-x-6 top-1/2 -translate-y-1/2 h-36 opacity-55"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 6px, transparent 6px, transparent 15px)',
                  }}
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full max-w-[495px] mx-auto p-2 sm:p-3 rounded-[20px] sm:rounded-[26px] bg-[#FFFFFF]/28 backdrop-blur-md border border-[#FFFFFF]/45 shadow-[0_24px_60px_rgba(11,53,88,0.12)]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSalesItem.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="bg-[#FFFFFF] rounded-[14px] sm:rounded-[18px] shadow-[0_10px_28px_rgba(11,53,88,0.08)] p-4 sm:p-7 w-full"
                    >
                      {activeSalesItem.id === 'personalization' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <Target className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-[14px] font-medium text-[#0B1A2B] truncate">
                                  {isRtl ? 'ترشيحات مخصّصة للزائر' : 'Tailored For Visitor #4812'}
                                </p>
                                <p className="text-[11.5px] text-[#476788] truncate">
                                  {isRtl ? 'بناءً على الذوق والتصفح الأخير' : 'Matched to browsing style & intent'}
                                </p>
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11px] font-medium shrink-0 tabular-nums">
                              {isRtl ? 'تطابق ٩٦٪' : '96% Match'}
                            </span>
                          </div>

                          <div className="flex sm:grid sm:grid-cols-3 gap-2.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
                            {[
                              {
                                img: content.designs.showcases[0].image,
                                title: isRtl ? 'معطف كتان' : 'Linen Coat',
                                price: '720 SAR',
                                score: '98%',
                              },
                              {
                                img: content.designs.showcases[1].image,
                                title: isRtl ? 'سيروم نباتي' : 'Oil Serum',
                                price: '255 SAR',
                                score: '95%',
                              },
                              {
                                img: content.designs.showcases[5].image,
                                title: isRtl ? 'ساعة كلاسيك' : 'Gold Watch',
                                price: '825 SAR',
                                score: '93%',
                              },
                            ].map((prod, pIdx) => (
                              <motion.div
                                key={prod.title}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: pIdx * 0.08 }}
                                className="w-[43%] min-[420px]:w-[36%] sm:w-auto shrink-0 snap-start rounded-xl border border-[#0B1A2B]/10 p-2 bg-[#F8FAFC]"
                              >
                                <div className="aspect-square rounded-lg overflow-hidden mb-2 relative">
                                  <motion.div
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{
                                      duration: 6 + pIdx,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                    }}
                                    className="w-full h-full"
                                  >
                                    <ResilientImage
                                      src={prod.img}
                                      alt={prod.title}
                                      fallbackLabel={prod.title}
                                      className="w-full h-full object-cover"
                                    />
                                  </motion.div>
                                  <span className="absolute top-1.5 start-1.5 px-1.5 py-0.5 rounded bg-[#FFFFFF]/90 text-[#006BFF] text-[9.5px] font-semibold tabular-nums">
                                    {prod.score}
                                  </span>
                                </div>
                                <p className="text-[11.5px] font-medium text-[#0B1A2B] truncate">{prod.title}</p>
                                <p className="text-[11px] text-[#476788] tabular-nums" dir="ltr">
                                  {prod.price}
                                </p>
                              </motion.div>
                            ))}
                          </div>

                          <div className="rounded-xl bg-[#F4F8FB] border border-[#0B1A2B]/8 px-3.5 py-2.5 flex items-center justify-between text-[12px]">
                            <span className="text-[#476788]">
                              {isRtl ? 'ارتفاع معدل التحويل' : 'Personalized feed lift'}
                            </span>
                            <span className="font-semibold text-[#059669] tabular-nums" dir="ltr">
                              +28% Conversion
                            </span>
                          </div>
                        </div>
                      )}

                      {activeSalesItem.id === 'themes' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-lg bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0">
                                <Palette className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B] truncate">
                                {isRtl ? 'ثيمات مصممة لعلامات الخليج' : 'GCC Brand Theme Library'}
                              </span>
                            </div>
                            <span className="text-[11.5px] font-medium text-[#006BFF] shrink-0">
                              {isRtl ? 'قابل للتخصيص' : 'Customizable'}
                            </span>
                          </div>

                          <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#0B1A2B]/10 bg-[#F8FAFC]">
                            <motion.div
                              key={selectedThemeIdx}
                              initial={{ opacity: 0.7, scale: 1.03 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.35 }}
                              className="w-full h-full"
                            >
                              <ResilientImage
                                src={
                                  [
                                    '/assets/templates/tpl_warmtide.webp',
                                    '/assets/templates/tpl_orelune.webp',
                                    '/assets/templates/tpl_travertine.webp',
                                  ][selectedThemeIdx]
                                }
                                alt="GCC Store Theme Preview"
                                fallbackLabel="Theme"
                                className="w-full h-full object-cover object-top"
                              />
                            </motion.div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {[
                                { label: isRtl ? 'رملي دافئ' : 'Warmtide', color: '#D97706' },
                                { label: isRtl ? 'أوريلون' : 'Orelune', color: '#0B1A2B' },
                                { label: isRtl ? 'حجر رمادي' : 'Travertine', color: '#006BFF' },
                              ].map((theme, tIdx) => (
                                <button
                                  key={theme.label}
                                  type="button"
                                  onClick={() => setSelectedThemeIdx(tIdx)}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11.5px] font-medium transition-colors cursor-pointer ${
                                    selectedThemeIdx === tIdx
                                      ? 'border-[#006BFF] bg-[#EBF3FF] text-[#006BFF]'
                                      : 'border-[#0B1A2B]/12 bg-[#FFFFFF] text-[#476788] hover:text-[#0B1A2B]'
                                  }`}
                                >
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: theme.color }}
                                  />
                                  <span>{theme.label}</span>
                                </button>
                              ))}
                            </div>
                            <span className="text-[11px] text-[#476788] hidden sm:inline">
                              {isRtl ? 'RTL + موبايل' : 'RTL + Mobile'}
                            </span>
                          </div>
                        </div>
                      )}

                      {activeSalesItem.id === 'multi-currency' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                                <Coins className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'عملات دول الخليج' : 'GCC Multi-Currency Checkout'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#EBF3FF] text-[#006BFF] text-[11px] font-medium">
                              {isRtl ? 'تحويل تلقائي' : 'Auto Convert'}
                            </span>
                          </div>

                          <div className="flex sm:grid sm:grid-cols-3 gap-2 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
                            {(
                              [
                                { code: 'SAR', label: isRtl ? 'ريال سعودي' : 'Saudi Riyal', price: '450.00' },
                                { code: 'AED', label: isRtl ? 'درهم إماراتي' : 'UAE Dirham', price: '440.50' },
                                { code: 'KWD', label: isRtl ? 'دينار كويتي' : 'Kuwaiti Dinar', price: '36.85' },
                              ] as const
                            ).map((curr) => {
                              const activeCurr = selectedCurrency === curr.code;
                              return (
                                <button
                                  key={curr.code}
                                  type="button"
                                  onClick={() => setSelectedCurrency(curr.code)}
                                  className={`min-w-[114px] sm:min-w-0 flex-1 shrink-0 snap-start p-2.5 sm:p-3 rounded-xl border text-start transition-all cursor-pointer ${
                                    activeCurr
                                      ? 'border-[#006BFF] bg-[#EBF3FF]/70 shadow-sm'
                                      : 'border-[#0B1A2B]/10 bg-[#F8FAFC] hover:border-[#0B1A2B]/25'
                                  }`}
                                >
                                  <p className="text-[11px] font-semibold text-[#006BFF]">{curr.code}</p>
                                  <p className="text-[15px] font-semibold text-[#0B1A2B] tabular-nums mt-0.5" dir="ltr">
                                    {curr.price}
                                  </p>
                                  <p className="text-[10.5px] text-[#476788] truncate">{curr.label}</p>
                                </button>
                              );
                            })}
                          </div>

                          <div className="rounded-xl bg-[#F4F8FB] border border-[#0B1A2B]/8 p-3.5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                <ResilientImage
                                  src={content.designs.showcases[0].image}
                                  alt="Store Product"
                                  fallbackLabel="Item"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[13px] font-medium text-[#0B1A2B] truncate">
                                  {isRtl ? 'معطف الكتان الفاخر' : 'Tailored Linen Coat'}
                                </p>
                                <p className="text-[11px] text-[#476788] truncate">
                                  {isRtl ? 'عرض السعر حسب موقع العميل' : 'Auto-detected customer currency'}
                                </p>
                              </div>
                            </div>
                            <span className="text-[14px] font-semibold text-[#0B1A2B] tabular-nums shrink-0" dir="ltr">
                              {selectedCurrency === 'SAR'
                                ? '450.00 SAR'
                                : selectedCurrency === 'AED'
                                  ? '440.50 AED'
                                  : '36.85 KWD'}
                            </span>
                          </div>
                        </div>
                      )}

                      {activeSalesItem.id === 'odoo' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center shrink-0">
                                <Link2 className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'مزامنة JARA ↔ Odoo' : 'JARA ↔ Odoo Unified Sync'}
                              </span>
                            </div>
                            <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11px] font-medium inline-flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              <span>{isRtl ? 'متصل' : 'Synced'}</span>
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {[
                              {
                                label: isRtl ? 'المخزون الفوري' : 'Real-Time Inventory',
                                detail: isRtl ? '١٤٢ صنفاً متزامناً دون فروقات' : '142 SKUs matched across warehouses',
                              },
                              {
                                label: isRtl ? 'تقارير المبيعات' : 'Sales Reports',
                                detail: isRtl ? 'ترحيل تلقائي للطلبات والفواتير' : 'Orders & tax lines synced automatically',
                              },
                              {
                                label: isRtl ? 'القيود المحاسبية' : 'Accounting Ledger',
                                detail: isRtl ? 'قيود يومية موحدة ومطابقة' : 'Unified payouts & journal entries',
                              },
                            ].map((row, rIdx) => (
                              <motion.div
                                key={row.label}
                                initial={{ opacity: 0, x: isRtl ? 8 : -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.26, delay: rIdx * 0.08 }}
                                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8"
                              >
                                <div className="min-w-0">
                                  <p className="text-[13px] font-medium text-[#0B1A2B] truncate">{row.label}</p>
                                  <p className="text-[11.5px] text-[#476788] truncate">{row.detail}</p>
                                </div>
                                <span className="w-6 h-6 rounded-full bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeSalesItem.id === 'seo' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <Search className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'معاينة الظهور في Google' : 'Google Search Snippet Preview'}
                              </span>
                            </div>
                            <span className="text-[11.5px] font-semibold text-[#059669] tabular-nums">
                              SEO 98/100
                            </span>
                          </div>

                          <div className="rounded-xl border border-[#0B1A2B]/10 bg-[#F8FAFC] p-4 space-y-1.5">
                            <p className="text-[11.5px] text-[#476788] truncate" dir="ltr">
                              https://nooratelier.store/products/regenerative-oil-serum
                            </p>
                            <p className="text-[15px] font-medium text-[#006BFF] leading-snug">
                              {isRtl
                                ? 'سيروم أورورا النباتي ٣٠ مل | متجر نور أتيليه'
                                : 'Regenerative Botanical Oil Serum 30ml | Noor Atelier'}
                            </p>
                            <p className="text-[12px] text-[#476788] leading-relaxed">
                              {isRtl
                                ? 'سيروم عناية يومي بتركيبة خفيفة متوفر الآن مع توصيل سريع لجميع مدن الخليج.'
                                : 'Lightweight cold-pressed botanical serum for daily hydration. Fast GCC delivery & instant checkout.'}
                            </p>
                          </div>

                          <div className="flex sm:grid sm:grid-cols-3 gap-2 text-center overflow-x-auto sm:overflow-visible no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0">
                            {[
                              isRtl ? 'روابط نظيفة' : 'Clean URLs',
                              isRtl ? 'عناوين مهيأة' : 'Meta Titles',
                              isRtl ? 'خريطة موقع' : 'Auto Sitemap',
                            ].map((tag) => (
                              <div
                                key={tag}
                                className="shrink-0 sm:shrink py-2 px-3 sm:px-2 rounded-lg bg-[#F4F8FB] border border-[#0B1A2B]/8 text-[11.5px] font-medium text-[#0B1A2B] flex items-center justify-center gap-1"
                              >
                                <Check className="w-3 h-3 text-[#059669] shrink-0" />
                                <span className="truncate">{tag}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeSalesItem.id === 'arabic' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <Globe className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'واجهة عربية أصيلة RTL' : 'Native Arabic RTL Storefront'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-medium">
                              RTL Native
                            </span>
                          </div>

                          <div
                            dir="rtl"
                            className="rounded-xl border border-[#0B1A2B]/10 bg-[#F8FAFC] p-4 space-y-3 text-right"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[14px] font-semibold text-[#0B1A2B]">متجر نور أتيليه</span>
                              <span className="px-2.5 py-1 rounded-md bg-[#006BFF] text-[#FFFFFF] text-[11px] font-medium">
                                أضف للسلة
                              </span>
                            </div>
                            <div className="flex items-center gap-3 pt-1">
                              <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                <ResilientImage
                                  src={content.designs.showcases[3].image}
                                  alt="مجموعة العناية"
                                  fallbackLabel="نور"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[13px] font-medium text-[#0B1A2B]">
                                  مجموعة الكتان والعود الموسمية
                                </p>
                                <p className="text-[11.5px] text-[#476788]">
                                  شحن سريع خلال ٤٨ ساعة · الدفع عند الاستلام أو أونلاين
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[12px] text-[#476788]">
                            <span>{isRtl ? 'خطوط عربية واضحة وتنسيق متوازن' : 'Crisp Arabic typography & native RTL flow'}</span>
                            <span className="text-[#006BFF] font-medium">AR · EN</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0B1A2B] mb-3.5 sm:mb-4">
                <span className="w-6 h-6 rounded-full bg-[#A7F3D0] text-[#0B1A2B] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-3.5 h-3.5" />
                </span>
                <span>{isRtl ? 'المبيعات والنمو' : 'Sales & Growth'}</span>
              </div>

              <h2 className="option4-editorial-title text-[1.95rem] sm:text-[3.15rem] text-[#0B1A2B] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] mb-6 sm:mb-9">
                {isRtl ? 'أدوات مصممة لزيادة مبيعات متجرك' : 'Built to convert and grow your sales'}
              </h2>

              <div className="divide-y divide-[#0B1A2B]/12 border-t border-b border-[#0B1A2B]/12">
                {salesGrowthItems.map((item, idx) => {
                  const Icon = item.Icon;
                  const active = idx === salesIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSalesIdx(idx)}
                      className="w-full py-3.5 sm:py-4 text-start transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/35 group-hover:text-[#0B1A2B]/65'
                            }`}
                          />
                          <span
                            className={`text-[14.5px] sm:text-[16px] font-medium leading-snug transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/40 group-hover:text-[#0B1A2B]/75'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.isCore && (
                            <span className="px-2 py-0.5 rounded bg-[#EBF3FF] text-[#006BFF] text-[10.5px] font-medium shrink-0">
                              {isRtl ? 'أساسي' : 'Core'}
                            </span>
                          )}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'border-[#0B1A2B]/20 text-[#0B1A2B] bg-[#FFFFFF]'
                              : 'border-[#0B1A2B]/10 text-[#0B1A2B]/30'
                          }`}
                        >
                          <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
                        </span>
                      </div>
                      {active && (
                        <p className="mt-2.5 ps-7 text-[13.5px] sm:text-[14px] text-[#476788] leading-[1.6]">
                          {item.desc}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SPLIT 3: OPERATIONS & SHIPPING (Accordion Left, Visual Stage Right)
          ==================================================================== */}
      <section id="features" className="py-14 sm:py-22">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0B1A2B] mb-3.5 sm:mb-4">
                <span className="w-6 h-6 rounded-full bg-[#DDD6FE] text-[#0B1A2B] flex items-center justify-center shrink-0">
                  <Truck className="w-3.5 h-3.5" />
                </span>
                <span>{isRtl ? 'العمليات والشحن' : 'Operations & Shipping'}</span>
              </div>

              <h2 className="option4-editorial-title text-[1.95rem] sm:text-[3.15rem] text-[#0B1A2B] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] mb-6 sm:mb-9">
                {isRtl
                  ? 'أدِر المخزون والشحن والمدفوعات في مكان واحد'
                  : 'Run shipping, stock, and orders effortlessly'}
              </h2>

              <div className="divide-y divide-[#0B1A2B]/12 border-t border-b border-[#0B1A2B]/12">
                {operationsItems.map((item, idx) => {
                  const Icon = item.Icon;
                  const active = idx === opsIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOpsIdx(idx)}
                      className="w-full py-3.5 sm:py-4 text-start transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/35 group-hover:text-[#0B1A2B]/65'
                            }`}
                          />
                          <span
                            className={`text-[14.5px] sm:text-[16px] font-medium leading-snug transition-colors ${
                              active ? 'text-[#0B1A2B]' : 'text-[#0B1A2B]/40 group-hover:text-[#0B1A2B]/75'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.isCore && (
                            <span className="px-2 py-0.5 rounded bg-[#EBF3FF] text-[#006BFF] text-[10.5px] font-medium shrink-0">
                              {isRtl ? 'أساسي' : 'Core'}
                            </span>
                          )}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'border-[#0B1A2B]/20 text-[#0B1A2B] bg-[#FFFFFF]'
                              : 'border-[#0B1A2B]/10 text-[#0B1A2B]/30'
                          }`}
                        >
                          <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
                        </span>
                      </div>
                      {active && (
                        <p className="mt-2.5 ps-7 text-[13.5px] sm:text-[14px] text-[#476788] leading-[1.6]">
                          {item.desc}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#2B66C9] via-[#A4B9FF] to-[#FBD2B8] p-3.5 sm:p-10 lg:p-12 min-h-[340px] sm:min-h-[540px] flex flex-col justify-center">
                <motion.div
                  aria-hidden="true"
                  animate={{ x: [0, 15, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-x-6 top-1/2 -translate-y-1/2 h-36 opacity-50"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.26) 0px, rgba(255,255,255,0.26) 6px, transparent 6px, transparent 15px)',
                  }}
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full max-w-[495px] mx-auto p-2 sm:p-3 rounded-[20px] sm:rounded-[26px] bg-[#FFFFFF]/25 backdrop-blur-md border border-[#FFFFFF]/40 shadow-[0_24px_60px_rgba(11,53,88,0.16)]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeOpsItem.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="bg-[#FFFFFF] rounded-[14px] sm:rounded-[18px] shadow-[0_10px_28px_rgba(11,53,88,0.1)] p-4 sm:p-7 w-full"
                    >
                      {activeOpsItem.id === 'shipping' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <Truck className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'مناطق الشحن والناقلين' : 'GCC Courier & Delivery'}
                              </span>
                            </div>
                            <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] text-[11px] font-medium">
                              {isRtl ? 'إشعار تلقائي' : 'Auto Alerts'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                            {(['Aramex', 'DHL', 'SMSA'] as const).map((carrier) => (
                              <button
                                key={carrier}
                                type="button"
                                onClick={() => setSelectedCarrier(carrier)}
                                className={`min-w-[84px] min-h-[40px] flex-1 shrink-0 py-2 px-2.5 rounded-lg border text-[12px] font-medium transition-colors cursor-pointer ${
                                  selectedCarrier === carrier
                                    ? 'border-[#006BFF] bg-[#EBF3FF] text-[#006BFF]'
                                    : 'border-[#0B1A2B]/12 bg-[#F8FAFC] text-[#476788] hover:text-[#0B1A2B]'
                                }`}
                              >
                                {carrier}
                              </button>
                            ))}
                          </div>

                          <div className="rounded-xl border border-[#0B1A2B]/10 bg-[#F8FAFC] p-3.5 flex items-center gap-3.5">
                            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                              <motion.div
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                className="w-full h-full"
                              >
                                <ResilientImage
                                  src={content.designs.showcases[0].image}
                                  alt="GCC Shipment Parcel"
                                  fallbackLabel="Order"
                                  className="w-full h-full object-cover"
                                />
                              </motion.div>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] font-semibold text-[#0B1A2B] truncate">
                                {isRtl ? 'شحنة #JR-8420 · الرياض ← دبي' : 'Shipment #JR-8420 · Riyadh → Dubai'}
                              </p>
                              <p className="text-[11.5px] text-[#476788] truncate mt-0.5">
                                {isRtl
                                  ? `الناقل: ${selectedCarrier} · التوصيل خلال ٢٤-٤٨ ساعة`
                                  : `Via ${selectedCarrier} Express · 24–48h GCC transit`}
                              </p>
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#ECFDF5]/70 border border-[#059669]/15 px-3.5 py-2.5 flex items-center justify-between text-[12px] text-[#065F46]">
                            <span className="truncate">
                              {isRtl
                                ? 'تم إرسال رابط التتبع تلقائياً عبر واتساب للعميل'
                                : 'Customer notified via WhatsApp & SMS tracking'}
                            </span>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          </div>
                        </div>
                      )}

                      {activeOpsItem.id === 'inventory' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0">
                                <Boxes className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'مراقبة المخزون والمقاسات' : 'Live Variant Stock Monitor'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[11px] font-medium">
                              {isRtl ? 'تنبيه نفاد' : '1 Low Alert'}
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {[
                              {
                                img: content.designs.showcases[0].image,
                                name: isRtl ? 'معطف كتان رملي' : 'Tailored Linen Coat',
                                variants: 'S (24) · M (18) · L (11)',
                                stock: isRtl ? 'متوفر' : '53 left',
                                low: false,
                              },
                              {
                                img: content.designs.showcases[1].image,
                                name: isRtl ? 'سيروم أورورا ٣٠ مل' : 'Aurora Botanical Serum',
                                variants: '30ml (4) · 50ml (15)',
                                stock: isRtl ? 'كمية منخفضة' : '4 left',
                                low: true,
                              },
                              {
                                img: content.designs.showcases[3].image,
                                name: isRtl ? 'خاتم ذهبي كلاسيك' : 'Architectural Ring',
                                variants: 'US 6 (14) · US 7 (19)',
                                stock: isRtl ? 'متوفر' : '33 left',
                                low: false,
                              },
                            ].map((item, idx) => (
                              <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: idx * 0.07 }}
                                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                    <ResilientImage
                                      src={item.img}
                                      alt={item.name}
                                      fallbackLabel={item.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[12.5px] font-medium text-[#0B1A2B] truncate">{item.name}</p>
                                    <p className="text-[11px] text-[#476788] truncate tabular-nums">{item.variants}</p>
                                  </div>
                                </div>
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 tabular-nums ${
                                    item.low
                                      ? 'bg-[#FEF3C7] text-[#B45309]'
                                      : 'bg-[#ECFDF5] text-[#059669]'
                                  }`}
                                >
                                  {item.stock}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeOpsItem.id === 'fulfillment' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <ClipboardList className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'لوحة تجهيز الطلبات' : 'Order Fulfillment Queue'}
                              </span>
                            </div>
                            <span className="text-[11.5px] text-[#476788] tabular-nums">
                              {isRtl ? '٢٤ طلباً اليوم' : '24 Orders Today'}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {(
                              [
                                { id: 'all', label: isRtl ? 'الكل' : 'All' },
                                { id: 'preparing', label: isRtl ? 'قيد التجهيز' : 'Preparing' },
                                { id: 'shipped', label: isRtl ? 'تم الشحن' : 'Shipped' },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setOrderFilter(tab.id)}
                                className={`px-3 py-1.5 rounded-lg text-[11.5px] font-medium transition-colors cursor-pointer ${
                                  orderFilter === tab.id
                                    ? 'bg-[#0B1A2B] text-[#FFFFFF]'
                                    : 'bg-[#F8FAFC] text-[#476788] hover:text-[#0B1A2B]'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          <div className="space-y-2.5">
                            {[
                              {
                                id: '#4918',
                                img: content.designs.showcases[4].image,
                                title: isRtl ? 'مصباح خزفي · المنامة' : 'Ceramic Lamp · Manama',
                                status: 'preparing',
                                label: isRtl ? 'قيد التجهيز' : 'Preparing',
                              },
                              {
                                id: '#4917',
                                img: content.designs.showcases[2].image,
                                title: isRtl ? 'سماعة ستوديو · الدوحة' : 'Studio Headphone · Doha',
                                status: 'shipped',
                                label: isRtl ? 'تم الشحن' : 'Shipped',
                              },
                            ]
                              .filter((o) => orderFilter === 'all' || o.status === orderFilter)
                              .map((order) => (
                                <div
                                  key={order.id}
                                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                      <ResilientImage
                                        src={order.img}
                                        alt={order.title}
                                        fallbackLabel={order.id}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-[12.5px] font-semibold text-[#0B1A2B] truncate">
                                        {order.id} · {order.title}
                                      </p>
                                      <p className="text-[11px] text-[#476788]">
                                        {isRtl ? 'بوليصة الشحن جاهزة' : 'Airwaybill & invoice ready'}
                                      </p>
                                    </div>
                                  </div>
                                  <span
                                    className={`px-2 py-1 rounded text-[11px] font-medium shrink-0 ${
                                      order.status === 'shipped'
                                        ? 'bg-[#ECFDF5] text-[#059669]'
                                        : 'bg-[#EBF3FF] text-[#006BFF]'
                                    }`}
                                  >
                                    {order.label}
                                  </span>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}

                      {activeOpsItem.id === 'gateways' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                                <CreditCard className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'بوابات الدفع الخليجية' : 'GCC Payment Gateways'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-medium">
                              {isRtl ? 'مفعّل' : 'Connected'}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5">
                            {['Mada · مدى', 'Apple Pay', 'Visa & Mastercard', 'BenefitPay / KNET'].map((method) => (
                              <div
                                key={method}
                                className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8 text-[12px] font-medium text-[#0B1A2B]"
                              >
                                <span className="truncate">{method}</span>
                                <Check className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                              </div>
                            ))}
                          </div>

                          <div className="rounded-xl bg-[#F4F8FB] border border-[#0B1A2B]/8 p-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                                <ResilientImage
                                  src={content.designs.showcases[5].image}
                                  alt="Checkout Product"
                                  fallbackLabel="Pay"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[12.5px] font-medium text-[#0B1A2B] truncate">
                                  {isRtl ? 'دفع آمن وفوري للعميل' : 'Instant Local Card Checkout'}
                                </p>
                                <p className="text-[11px] text-[#476788] truncate">
                                  {isRtl ? 'تسوية تلقائية لحساب متجرك' : 'Direct bank payout settlements'}
                                </p>
                              </div>
                            </div>
                            <span className="text-[12.5px] font-semibold text-[#006BFF] tabular-nums shrink-0" dir="ltr">
                              PCI-DSS
                            </span>
                          </div>
                        </div>
                      )}

                      {activeOpsItem.id === 'coupons' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0">
                                <Tag className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'عروض وكوبونات ترويجية' : 'Active Promo Campaign'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-medium tabular-nums">
                              20% OFF
                            </span>
                          </div>

                          <div className="rounded-xl border border-dashed border-[#006BFF]/35 bg-[#EBF3FF]/50 p-4 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-medium text-[#476788]">
                                {isRtl ? 'كود الخصم الفعّال' : 'Active Coupon Code'}
                              </p>
                              <p className="text-[18px] font-semibold tracking-wider text-[#0B1A2B] mt-0.5" dir="ltr">
                                GCC20
                              </p>
                            </div>
                            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#0B1A2B]/10">
                              <ResilientImage
                                src={content.designs.showcases[1].image}
                                alt="Promo Bundle"
                                fallbackLabel="Promo"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8">
                              <p className="text-[#476788]">{isRtl ? 'مرات الاستخدام' : 'Redemptions'}</p>
                              <p className="text-[15px] font-semibold text-[#0B1A2B] tabular-nums mt-0.5">148</p>
                            </div>
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#0B1A2B]/8">
                              <p className="text-[#476788]">{isRtl ? 'عائد الحملة' : 'Promo Revenue'}</p>
                              <p className="text-[15px] font-semibold text-[#059669] tabular-nums mt-0.5" dir="ltr">
                                18,400 SAR
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeOpsItem.id === 'domain' && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A2B]/10">
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                                <Globe className="w-4 h-4" />
                              </span>
                              <span className="text-[14.5px] font-medium text-[#0B1A2B]">
                                {isRtl ? 'ربط النطاق المخصص' : 'Custom Brand Domain'}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-medium">
                              SSL Active
                            </span>
                          </div>

                          <div className="rounded-xl border border-[#0B1A2B]/12 bg-[#F8FAFC] overflow-hidden">
                            <div className="px-3.5 py-2 bg-[#FFFFFF] border-b border-[#0B1A2B]/8 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#059669]" />
                              <span className="text-[12px] font-medium text-[#0B1A2B] truncate" dir="ltr">
                                https://nooratelier.com
                              </span>
                            </div>
                            <div className="aspect-[16/9] overflow-hidden relative">
                              <ResilientImage
                                src="/assets/templates/tpl_warmtide.webp"
                                alt="Branded Storefront on Custom Domain"
                                fallbackLabel="Storefront"
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[12px] text-[#476788]">
                            <span>{isRtl ? 'شهادة أمان SSL مجانية وتجديد تلقائي' : 'Free HTTPS certificate & instant DNS setup'}</span>
                            <Check className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
