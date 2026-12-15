import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Globe,
  HelpCircle,
  Layers,
  Mail,
  MessageSquare,
  Package,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Truck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { Locale, ModalKind, SiteContent } from '../data/jaraContent';
import { ResilientImage } from './ResilientImage';
import merchantOneImg from '../assets/images/merchant_portrait_one_1797287418869.jpg';
import merchantTwoImg from '../assets/images/merchant_portrait_two_1797287418741.jpg';
import merchantThreeImg from '../assets/images/merchant_portrait_three_1797287419003.jpg';
import merchantFourImg from '../assets/images/merchant_portrait_four_1797287421006.jpg';
import merchantFiveImg from '../assets/images/merchant_portrait_five_1797287458134.jpg';
import cutoutLadyLaptopImg from '../assets/images/cutout_lady_laptop.png';
import cutoutMerchantLeftImg from '../assets/images/cutout_merchant_left.png';
import cutoutMerchantRightImg from '../assets/images/cutout_merchant_right.png';

interface Option4StoriesAndFooterProps {
  locale: Locale;
  content: SiteContent;
  onOpenModal: (modal: ModalKind) => void;
}

const INTEGRATION_TILES = [
  { Icon: CreditCard, bg: 'bg-[#EBF3FF]', color: 'text-[#006BFF]', label: 'Payments' },
  { Icon: Truck, bg: 'bg-[#E6F4F1]', color: 'text-[#0D9488]', label: 'Shipping' },
  { Icon: ShoppingBag, bg: 'bg-[#FEF3C7]', color: 'text-[#D97706]', label: 'Checkout' },
  { Icon: Mail, bg: 'bg-[#FEE2E2]', color: 'text-[#DC2626]', label: 'Email' },
  { Icon: Globe, bg: 'bg-[#E0F2FE]', color: 'text-[#0284C7]', label: 'Domains' },
  { Icon: Sparkles, bg: 'bg-[#F3E8FF]', color: 'text-[#7C3AED]', label: 'AI Search' },
  { Icon: BarChart3, bg: 'bg-[#ECFDF5]', color: 'text-[#059669]', label: 'Analytics' },
  { Icon: Store, bg: 'bg-[#EEF2FF]', color: 'text-[#4F46E5]', label: 'POS' },
  { Icon: Package, bg: 'bg-[#FFF7ED]', color: 'text-[#EA580C]', label: 'Inventory' },
  { Icon: Users, bg: 'bg-[#F0FDF4]', color: 'text-[#16A34A]', label: 'CRM' },
  { Icon: Layers, bg: 'bg-[#F5F3FF]', color: 'text-[#6D28D9]', label: 'Catalog' },
  { Icon: Zap, bg: 'bg-[#FEFCE8]', color: 'text-[#CA8A04]', label: 'Automations' },
  { Icon: ShieldCheck, bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', label: 'Security' },
  { Icon: MessageSquare, bg: 'bg-[#FDF2F8]', color: 'text-[#DB2777]', label: 'Support' },
  { Icon: Send, bg: 'bg-[#F0FDFA]', color: 'text-[#0F766E]', label: 'Alerts' },
];

export function Option4StoriesAndFooter({
  locale,
  content,
  onOpenModal,
}: Option4StoriesAndFooterProps) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [growthExtraCredits, setGrowthExtraCredits] = useState(false);
  const [openTooltipPlan, setOpenTooltipPlan] = useState<'free' | 'growth' | 'enterprise' | null>(null);
  const [bottomIgLink, setBottomIgLink] = useState('');
  const isRtl = locale === 'ar';

  const stories = isRtl
    ? [
        {
          metric: '١٠٠٪ مصمم لأصحاب المتاجر في الخليج',
          quote:
            '«كنا نفتقد منصة بهذه السهولة في البحرين منذ زمن طويل — لقد جعلت إدارة المتجر أسهل بكثير. وما يميز الفريق هو سرعة الاستجابة وحل أي استفسار فوراً.»',
          author: 'متجر المنامة',
          role: 'تاجر موثق · البحرين',
          caption: 'متجر المنامة · أزياء وتجزئة',
          image: merchantOneImg,
        },
        {
          metric: 'تنظيم أفضل للطلبات وزيادة المبيعات',
          quote:
            '«بصراحة، المتجر الذي تم تصميمه لي كان من أفضل القرارات لنشاطي. يعكس هوية Darla Line بسلاسة وساعدني في تنظيم الطلبات بشكل مباشر ورفع المبيعات.»',
          author: 'Darla Line',
          role: 'علامة أزياء · الخليج',
          caption: 'Darla Line · هوية متجر متكاملة',
          image: merchantTwoImg,
        },
        {
          metric: 'شحن بنقرة واحدة وقاعدة عملاء جاهزة',
          quote:
            '«المنصة تبسّط المدفوعات والشحن بشكل مذهل. لا داعي للاتصال بشركة التوصيل بنفسك — بنقرة واحدة يصل المندوب وتُحفظ بيانات عملائك لإعادة التواصل معهم.»',
          author: 'عالية للهدايا',
          role: 'متجر إلكتروني · الخليج',
          caption: 'عالية للهدايا · شحن مؤتمت',
          image: merchantThreeImg,
        },
        {
          metric: 'سهولة استخدام ودعم حقيقي للتاجر',
          quote:
            '«منذ البداية في بناء متجري مع الفريق كانوا متفهمين وصبورين ويستمعون لكل تفصيل. المنصة سهلة جداً وأسعارها مناسبة خاصة لمن يبدأ مشروعه.»',
          author: 'Bahrain Style',
          role: 'متجر تجزئة · البحرين',
          caption: 'Bahrain Style · شريك النجاح',
          image: merchantFourImg,
        },
        {
          metric: '٣× إطلاق أسرع لمتجرك الخليجي',
          quote:
            '«شهادة تجريبية (Placeholder): أطلقنا متجرنا بالعربية والإنجليزية مع دعم العملات الخليجية وتنبيهات الشحن التلقائية في أقل من ساعة واحدة.»',
          author: 'استوديو ليلى',
          role: 'قصة تجريبية · Placeholder',
          caption: 'استوديو ليلى · تصميم وهدايا',
          image: merchantFiveImg,
        },
      ]
    : [
        {
          metric: '100% built for GCC store owners',
          quote:
            '“We had been missing a platform like this in Bahrain for so long — it made things so much easier for store owners. What stands out most is how quickly they respond and resolve issues.”',
          author: 'Manama Concept',
          role: 'Verified Merchant · Bahrain',
          caption: 'Manama Concept · Bahrain Retail',
          image: merchantOneImg,
        },
        {
          metric: 'Organized orders & boosted sales',
          quote:
            '“Honestly, the store built for me was one of the best decisions I made for my business. A professional storefront that reflects Darla Line’s identity simply and smoothly, helping organize orders and boost sales.”',
          author: 'Darla Line',
          role: 'Fashion Brand · GCC',
          caption: 'Darla Line · Storefront Identity',
          image: merchantTwoImg,
        },
        {
          metric: '1-tap courier & saved buyers',
          quote:
            '“It simplifies so many things like payments and shipping. You don’t need to call the courier yourself — with one tap they come to you, and previous customer details stay saved automatically.”',
          author: 'Alia Home & Gifts',
          role: 'Boutique Merchant · GCC',
          caption: 'Alia Home · Shipping & CRM',
          image: merchantThreeImg,
        },
        {
          metric: 'Simple setup & genuine care',
          quote:
            '“From the very start of building my website, they were understanding and patient — listening to everything I said. The platform is very easy to use and ideal for store owners starting out.”',
          author: 'Bahrain Style',
          role: 'Retail Storefront · Bahrain',
          caption: 'Bahrain Style · GCC Merchant',
          image: merchantFourImg,
        },
        {
          metric: '3x faster bilingual launch',
          quote:
            '“Placeholder testimonial: Launching our Arabic and English storefront with multi-currency GCC pricing and automatic courier tracking took less than an afternoon.”',
          author: 'Layla Craft Studio',
          role: 'Placeholder Testimonial',
          caption: 'Layla Craft · Placeholder Story',
          image: merchantFiveImg,
        },
      ];

  const farPrevStory = stories[(storyIdx - 2 + stories.length) % stories.length];
  const prevStory = stories[(storyIdx - 1 + stories.length) % stories.length];
  const activeStory = stories[storyIdx] || stories[0];
  const nextStory = stories[(storyIdx + 1) % stories.length];
  const farNextStory = stories[(storyIdx + 2) % stories.length];

  const BridgeConnector = ({ className = '' }: { className?: string }) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 56"
      fill="none"
      className={`w-5 h-12 shrink-0 -mx-1 relative z-10 ${className}`}
    >
      <path
        d="M0 2C8 14 16 14 24 2V54C16 42 8 42 0 54V2Z"
        fill="#FFFFFF"
      />
    </svg>
  );

  return (
    <>
      {/* ====================================================================
          SECTION 7: WHAT MERCHANTS SAY (Screenshot 04 Design + Screenshot 05 Content)
          ==================================================================== */}
      <section
        className="py-12 sm:py-24 overflow-hidden"
        style={{
          background:
            'linear-gradient(155deg, #749FE8 0%, #B8CAF8 28%, #FAE4D3 62%, #F5EEFA 86%, #FAF9F6 100%)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B3558]/80 mb-3">
              {isRtl ? 'ما يقوله التجّار' : 'WHAT MERCHANTS SAY'}
            </p>
            <h2 className="option4-section-heading text-[1.95rem] sm:text-[3.1rem] text-[#0B1A2B] leading-[1.16] sm:leading-[1.14] tracking-[-0.032em]">
              {isRtl ? (
                <>
                  شريك النجاح لـ{' '}
                  <span className="inline-block bg-[#FFFFFF]/92 text-[#0B1A2B] px-2.5 sm:px-3.5 py-0.5 rounded-xl shadow-[0_6px_18px_rgba(11,53,88,0.08)]">
                    التجارة الإلكترونية في الخليج
                  </span>
                </>
              ) : (
                <>
                  The Success Partner for{' '}
                  <span className="inline-block bg-[#FFFFFF]/92 text-[#0B1A2B] px-2.5 sm:px-3.5 py-0.5 rounded-xl shadow-[0_6px_18px_rgba(11,53,88,0.08)]">
                    E-commerce in the GCC
                  </span>
                </>
              )}
            </h2>
          </div>

          {/* 5-Frame Connected Peeking Carousel Stage (Screenshot 04 Style) */}
          <div className="relative flex items-center justify-center">
            {/* Far-Left Outer Peeking Vertical Card */}
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setStoryIdx((storyIdx - 2 + stories.length) % stories.length)}
              aria-label="View earlier merchant story"
              className="hidden lg:flex w-[64px] h-[200px] rounded-[20px] bg-[#FFFFFF] p-2 shadow-[0_14px_34px_rgba(11,53,88,0.08)] shrink-0 cursor-pointer"
            >
              <div className="w-full h-full rounded-[13px] overflow-hidden">
                <ResilientImage
                  src={farPrevStory.image}
                  alt={farPrevStory.author}
                  fallbackLabel={farPrevStory.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.button>

            <BridgeConnector className="hidden lg:block" />

            {/* Mid-Left Peeking Vertical Card */}
            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setStoryIdx((storyIdx - 1 + stories.length) % stories.length)}
              aria-label="Previous merchant story"
              className="hidden md:flex w-[104px] xl:w-[116px] h-[300px] rounded-[24px] bg-[#FFFFFF] p-2.5 shadow-[0_18px_42px_rgba(11,53,88,0.1)] shrink-0 cursor-pointer"
            >
              <div className="w-full h-full rounded-[16px] overflow-hidden">
                <ResilientImage
                  src={prevStory.image}
                  alt={prevStory.author}
                  fallbackLabel={prevStory.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.button>

            <BridgeConnector className="hidden md:block" />

            {/* Active Centered Spotlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 w-full max-w-[760px] bg-[#FFFFFF] rounded-[28px] shadow-[0_24px_64px_rgba(11,53,88,0.13)] overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.author}
                  initial={{ opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 sm:p-7 items-stretch"
                >
                  <div className="md:col-span-6 py-1 sm:py-2 ps-1 sm:ps-2 flex flex-col justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <span
                            key={starIdx}
                            className="w-4.5 h-4.5 rounded bg-[#0B1A2B] text-[#FFFFFF] flex items-center justify-center"
                          >
                            <Star className="w-2.5 h-2.5 fill-current" />
                          </span>
                        ))}
                      </div>
                      <p className="option4-section-heading text-2xl sm:text-[1.85rem] tracking-[-0.028em] text-[#0B1A2B] leading-[1.12] mb-6">
                        {activeStory.metric}
                      </p>
                      <blockquote className="calendly-display text-[1.12rem] sm:text-[1.24rem] font-medium tracking-[-0.015em] text-[#0B1A2B] leading-[1.38]">
                        {activeStory.quote}
                      </blockquote>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#F1F5F9] text-[11.5px] font-medium text-[#0B1A2B]">
                        {activeStory.author}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#F1F5F9] text-[11.5px] text-[#476788]">
                        {activeStory.role}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-6">
                    <div className="relative h-[250px] sm:h-80 md:h-full md:min-h-[340px] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-[#F8FAFC]">
                      <motion.div
                        initial={{ scale: 1.06, opacity: 0.85 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                      >
                        <ResilientImage
                          src={activeStory.image}
                          alt={activeStory.author}
                          fallbackLabel={activeStory.author}
                          className="w-full h-full object-cover object-top"
                        />
                      </motion.div>
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0B1A2B]/85 via-[#0B1A2B]/35 to-transparent">
                        <p className="text-[13px] font-medium text-[#FFFFFF]">{activeStory.caption}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <BridgeConnector className="hidden md:block" />

            {/* Mid-Right Peeking Vertical Card */}
            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setStoryIdx((storyIdx + 1) % stories.length)}
              aria-label="Next merchant story"
              className="hidden md:flex w-[104px] xl:w-[116px] h-[300px] rounded-[24px] bg-[#FFFFFF] p-2.5 shadow-[0_18px_42px_rgba(11,53,88,0.1)] shrink-0 cursor-pointer"
            >
              <div className="w-full h-full rounded-[16px] overflow-hidden">
                <ResilientImage
                  src={nextStory.image}
                  alt={nextStory.author}
                  fallbackLabel={nextStory.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.button>

            <BridgeConnector className="hidden lg:block" />

            {/* Far-Right Outer Peeking Vertical Card */}
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setStoryIdx((storyIdx + 2) % stories.length)}
              aria-label="View later merchant story"
              className="hidden lg:flex w-[64px] h-[200px] rounded-[20px] bg-[#FFFFFF] p-2 shadow-[0_14px_34px_rgba(11,53,88,0.08)] shrink-0 cursor-pointer"
            >
              <div className="w-full h-full rounded-[13px] overflow-hidden">
                <ResilientImage
                  src={farNextStory.image}
                  alt={farNextStory.author}
                  fallbackLabel={farNextStory.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.button>
          </div>

          {/* Interactive Dot Pagination + Mobile Prev/Next Controls */}
          <div className="flex items-center justify-center gap-3 mt-7 sm:mt-9">
            <button
              type="button"
              aria-label={isRtl ? 'القصة السابقة' : 'Previous story'}
              onClick={() => setStoryIdx((storyIdx - 1 + stories.length) % stories.length)}
              className="md:hidden w-10 h-10 rounded-full bg-[#FFFFFF]/85 border border-[#0B3558]/10 text-[#0B3558] flex items-center justify-center shadow-xs cursor-pointer"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <div className="flex items-center justify-center gap-2">
              {stories.map((s, idx) => {
                const active = idx === storyIdx;
                return (
                  <button
                    key={s.author}
                    type="button"
                    aria-label={`View story ${idx + 1}`}
                    onClick={() => setStoryIdx(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active ? 'w-7 bg-[#006BFF]' : 'w-2.5 bg-[#0B3558]/20 hover:bg-[#0B3558]/40'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              aria-label={isRtl ? 'القصة التالية' : 'Next story'}
              onClick={() => setStoryIdx((storyIdx + 1) % stories.length)}
              className="md:hidden w-10 h-10 rounded-full bg-[#FFFFFF]/85 border border-[#0B3558]/10 text-[#0B3558] flex items-center justify-center shadow-xs cursor-pointer"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 7B: CLEAR PRICING (After Testimonials — Screenshot 02 + 03)
          ==================================================================== */}
      <section id="pricing" className="py-14 sm:py-26 bg-[#FAF9F6] border-b border-[#0B1A2B]/8">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
            <div className="max-w-xl">
              <h2 className="option4-editorial-title text-[2.15rem] sm:text-[3.25rem] text-[#0B1A2B] leading-[1.06] tracking-[-0.032em]">
                {isRtl ? 'أسعار واضحة وشفافة.' : 'Clear pricing.'}
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3.5">
              <p className="text-[14px] sm:text-[15px] text-[#476788]">
                {isRtl
                  ? 'ابدأ مجاناً للأبد أو قم بالترقية في أي وقت · مصممة لعلامات الخليج · دعم فني شامل'
                  : 'Start free forever or upgrade anytime · Built for GCC brands · Full support included'}
              </p>

              <div
                role="radiogroup"
                aria-label={isRtl ? 'دورة الفوترة' : 'Billing cycle'}
                className="inline-flex flex-wrap items-center gap-4 text-[13.5px] font-medium text-[#0B1A2B]"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={billingCycle === 'monthly'}
                  onClick={() => setBillingCycle('monthly')}
                  className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      billingCycle === 'monthly' ? 'border-[#0B1A2B]' : 'border-[#0B1A2B]/35'
                    }`}
                  >
                    {billingCycle === 'monthly' && <span className="w-2 h-2 rounded-full bg-[#0B1A2B]" />}
                  </span>
                  <span className={billingCycle === 'monthly' ? 'text-[#0B1A2B]' : 'text-[#476788]'}>
                    {isRtl ? 'دفع شهري' : 'Billed monthly'}
                  </span>
                </button>

                <span className="h-3.5 w-px bg-[#0B1A2B]/15" aria-hidden="true" />

                <button
                  type="button"
                  role="radio"
                  aria-checked={billingCycle === 'yearly'}
                  onClick={() => setBillingCycle('yearly')}
                  className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      billingCycle === 'yearly' ? 'border-[#0B1A2B]' : 'border-[#0B1A2B]/35'
                    }`}
                  >
                    {billingCycle === 'yearly' && <span className="w-2 h-2 rounded-full bg-[#0B1A2B]" />}
                  </span>
                  <span className={billingCycle === 'yearly' ? 'text-[#0B1A2B]' : 'text-[#476788]'}>
                    {isRtl ? 'دفع سنوي' : 'Billed yearly'}
                  </span>
                </button>

                <span className="px-2.5 py-1 rounded bg-[#EAECEF] text-[#0B1A2B] text-[11.5px] font-medium">
                  {isRtl ? 'وفّر حتى ١٧٪' : 'Save up to 17%'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pt-6 lg:pt-10 pb-3 lg:pb-0">
            {/* PLAN 1: FREE FOREVER — Screenshot 01 Frosted Double-Bezel Box */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-[84vw] max-w-[350px] sm:w-[335px] lg:w-auto shrink-0 snap-center lg:snap-align-none rounded-[26px] p-[6px] bg-[#FFFFFF]/75 border border-[#0B1A2B]/8 shadow-[0_14px_40px_rgba(11,53,88,0.06)] flex flex-col"
            >
              <div className="bg-[#FFFFFF] rounded-[20px] border border-[#0B1A2B]/8 p-6 sm:p-7 flex-1 flex flex-col">
                <div>
                  <h3 className="text-[1.75rem] font-semibold tracking-[-0.025em] text-[#0B1A2B]">
                    {isRtl ? 'المجانية · Free' : 'Free'}
                  </h3>

                  <div className="mt-2.5 h-5 flex items-center">
                    <span className="text-[12.5px] font-medium text-[#476788]">
                      {isRtl ? 'مجانية للأبد · بدون بطاقة' : 'Free forever · No credit card'}
                    </span>
                  </div>

                  <p className="text-[13.5px] text-[#476788] mt-3 min-h-[38px]">
                    {isRtl
                      ? 'مثالية للأعمال والمشاريع التي تبدأ البيع محلياً'
                      : 'Perfect for businesses launching their first store'}
                  </p>

                  {/* Price Row with Editorial Numerals + Dotted Unit Popover */}
                  <div className="mt-5 mb-6 flex flex-wrap items-baseline gap-2" dir="ltr">
                    <span className="option4-editorial-title text-[2.95rem] font-semibold tracking-[-0.032em] text-[#0B1A2B] tabular-nums leading-none">
                      0
                    </span>

                    <div
                      className="relative inline-flex items-center"
                      onMouseEnter={() => setOpenTooltipPlan('free')}
                      onMouseLeave={() => setOpenTooltipPlan((cur) => (cur === 'free' ? null : cur))}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTooltipPlan((cur) => (cur === 'free' ? null : 'free'))
                        }
                        aria-expanded={openTooltipPlan === 'free'}
                        className="text-[13px] font-medium text-[#476788] border-b border-dotted border-[#476788]/75 hover:text-[#0B1A2B] hover:border-[#0B1A2B] transition-colors cursor-help pb-0.5"
                      >
                        BHD / forever
                      </button>

                      <AnimatePresence>
                        {openTooltipPlan === 'free' && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.96 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            dir={isRtl ? 'rtl' : 'ltr'}
                            className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-3 w-56 sm:w-64 max-w-[calc(100vw-3rem)] z-30 rounded-[10px] bg-[#0B1A2B] text-[#FFFFFF] text-[12px] leading-[1.45] p-3.5 shadow-[0_16px_38px_rgba(11,26,43,0.3)] pointer-events-none text-start"
                          >
                            {isRtl
                              ? 'تشمل الباقة استضافة كاملة وبوابة دفع محلية مع رسوم ١٪ عند إتمام الدفع. يمكنك الترقية في أي وقت.'
                              : 'Includes full storefront hosting and local GCC payment gateway, with a 1% checkout fee. Upgrade anytime.'}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0B1A2B]"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'signup',
                        plan: content.pricing.plans[0].name,
                        source: 'Option 4 Pricing Free',
                      })
                    }
                    className="w-full min-h-[44px] py-3 px-4 rounded-xl border border-[#0B1A2B]/25 hover:border-[#0B1A2B] hover:bg-[#F8FAFC] text-[#0B1A2B] text-[14px] font-medium flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>{isRtl ? 'ابدأ مجاناً' : 'Start for free'}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <div className="mt-7 pt-6 border-t border-[#0B1A2B]/10 flex-1">
                  <p className="text-[12.5px] text-[#476788] mb-3">
                    {isRtl ? 'تشمل الباقة:' : 'Includes:'}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0B1A2B] mb-4">
                    <span className="w-6 h-6 rounded-md bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                    <span>{isRtl ? 'أساسيات المتجر' : 'Storefront Core'}</span>
                  </div>

                  <ul className="space-y-2.5 text-[13.5px] text-[#0B1A2B]">
                    {[
                      isRtl ? 'عدد غير محدود من المنتجات' : 'Unlimited products',
                      isRtl ? 'نطاق خاص بعلامتك' : 'Custom domain',
                    ].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5">
                      <Bot className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                      <span>
                        {isRtl ? '٢٥٠ رصيد ذكاء اصطناعي شهرياً' : '250 AI credits per month'}
                      </span>
                    </li>
                    {[
                      isRtl ? 'لغة واحدة' : '1 language',
                      isRtl ? 'عملة واحدة' : '1 currency',
                      isRtl ? 'دعم عبر واتساب' : 'WhatsApp support',
                      isRtl ? 'خيارات شحن مخصصة' : 'Custom shipping options',
                      isRtl ? 'بوابة دفع محلية' : 'Local payment gateway',
                      isRtl ? 'كوبونات وخصومات' : 'Coupons & discounts',
                      isRtl ? 'تتبع حالة الطلبات' : 'Order status tracking',
                    ].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-[#476788]">
                      <Check className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                      <span>{isRtl ? 'رسوم ١٪ عند إتمام الدفع' : '1% checkout fee'}</span>
                    </li>
                    {[
                      isRtl ? 'بيكسل التتبع' : 'Tracking pixels',
                      isRtl ? 'أكواد مخصصة' : 'Custom code',
                    ].map((excluded) => (
                      <li key={excluded} className="flex items-start gap-2.5 text-[#94A3B8]">
                        <X className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                        <span>{excluded}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* PLAN 2: GROWTH — Screenshot 01 Continuous Gradient Frame + All-Round Inner White Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  'linear-gradient(180deg, #1356B9 0%, #2C7DED 38%, #88CEF0 78%, #DFEBFF 100%)',
              }}
              className="w-[84vw] max-w-[350px] sm:w-[335px] lg:w-auto shrink-0 snap-center lg:snap-align-none rounded-[26px] p-[6px] shadow-[0_24px_60px_rgba(0,107,255,0.18)] lg:-mt-9 flex flex-col"
            >
              <div className="px-4 pt-2 pb-2.5 text-[11px] font-bold uppercase tracking-[0.11em] text-[#FFFFFF]">
                {isRtl ? 'الأكثر طلباً' : 'Most popular'}
              </div>

              <div className="bg-[#FFFFFF] rounded-[20px] p-6 sm:p-7 flex-1 flex flex-col">
                <div>
                  <h3 className="text-[1.75rem] font-semibold tracking-[-0.025em] text-[#0B1A2B]">
                    {isRtl ? 'النمو · Growth' : 'Growth'}
                  </h3>

                  {/* Interactive Gradient Pill Toggle (Matches Screenshot 01) */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={growthExtraCredits}
                    onClick={() => setGrowthExtraCredits((prev) => !prev)}
                    className="mt-2.5 inline-flex items-center gap-2.5 text-start cursor-pointer group"
                  >
                    <span
                      className={`relative w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                        growthExtraCredits
                          ? 'bg-gradient-to-r from-[#D98CF6] to-[#4A7BF7]'
                          : 'bg-gradient-to-r from-[#E6B8F9] to-[#9ABAF9]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full bg-[#FFFFFF] shadow-sm transition-transform duration-200 ${
                          growthExtraCredits
                            ? isRtl
                              ? '-translate-x-4'
                              : 'translate-x-4'
                            : 'translate-x-0'
                        }`}
                      />
                    </span>
                    <span className="text-[12.5px] font-medium text-[#5243AA] group-hover:text-[#0B1A2B] transition-colors">
                      {isRtl ? 'إضافة +٢٥٠ رصيد ذكاء اصطناعي' : 'Add +250 AI Credits'}
                    </span>
                  </button>

                  <p className="text-[13.5px] text-[#476788] mt-3 min-h-[38px]">
                    {isRtl
                      ? 'للمتاجر التي تبيع في الخليج وتسعى للتوسع والنمو'
                      : 'For stores selling across the GCC and looking to grow'}
                  </p>

                  {/* Price Row with Editorial Numerals + Dotted Unit Popover + Save Badge */}
                  <div className="mt-5 mb-6 flex flex-wrap items-baseline gap-2" dir="ltr">
                    <span className="option4-editorial-title text-[2.95rem] font-semibold tracking-[-0.032em] text-[#0B1A2B] tabular-nums leading-none">
                      {billingCycle === 'yearly'
                        ? growthExtraCredits
                          ? '130'
                          : '110'
                        : growthExtraCredits
                        ? '13'
                        : '11'}
                    </span>

                    <div
                      className="relative inline-flex items-center"
                      onMouseEnter={() => setOpenTooltipPlan('growth')}
                      onMouseLeave={() => setOpenTooltipPlan((cur) => (cur === 'growth' ? null : cur))}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTooltipPlan((cur) => (cur === 'growth' ? null : 'growth'))
                        }
                        aria-expanded={openTooltipPlan === 'growth'}
                        className="text-[13px] font-medium text-[#476788] border-b border-dotted border-[#476788]/75 hover:text-[#0B1A2B] hover:border-[#0B1A2B] transition-colors cursor-help pb-0.5"
                      >
                        {billingCycle === 'yearly' ? 'BHD / year' : 'BHD / month'}
                      </button>

                      <AnimatePresence>
                        {openTooltipPlan === 'growth' && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.96 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            dir={isRtl ? 'rtl' : 'ltr'}
                            className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-3 w-56 sm:w-64 max-w-[calc(100vw-3rem)] z-30 rounded-[10px] bg-[#0B1A2B] text-[#FFFFFF] text-[12px] leading-[1.45] p-3.5 shadow-[0_16px_38px_rgba(11,26,43,0.3)] pointer-events-none text-start"
                          >
                            {isRtl
                              ? 'تشمل جميع مزايا المجانية بالإضافة إلى اللغتين، عملات الخليج، وبيكسلات التتبع مع ٠٪ عمولة مبيعات.'
                              : 'Includes dual-language store, all GCC currencies (BHD, OMR, QAR), and ad pixels with 0% commission.'}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0B1A2B]"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {billingCycle === 'yearly' && (
                      <span className="px-2 py-0.5 rounded bg-[#EAECEF] text-[#0B1A2B] text-[11px] font-medium">
                        {isRtl ? 'وفّر ١٧٪' : 'Save 17%'}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'signup',
                        plan: growthExtraCredits ? 'Growth + AI Credits' : 'Growth',
                        source: 'Option 4 Pricing Growth',
                      })
                    }
                    className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#0B1A2B] hover:bg-[#006BFF] text-[#FFFFFF] text-[14px] font-medium flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>{isRtl ? 'ابدأ الآن' : 'Start now'}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <div className="mt-7 pt-6 border-t border-[#0B1A2B]/10 flex-1">
                  <p className="text-[12.5px] text-[#476788] mb-3">
                    {isRtl ? 'كل مزايا المجانية، بالإضافة إلى:' : 'Everything in Free, and:'}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0B1A2B] mb-4">
                    <span className="w-6 h-6 rounded-md bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                      <TrendingUp className="w-3.5 h-3.5" />
                    </span>
                    <span>{isRtl ? 'النمو والتوسع الخليجي' : 'GCC Growth & Tracking'}</span>
                  </div>

                  <ul className="space-y-2.5 text-[13.5px] text-[#0B1A2B]">
                    {[
                      isRtl ? 'كل مزايا الباقة المجانية' : 'Everything in Free',
                      isRtl ? '٠٪ عمولة على المبيعات' : '0% sales commission',
                      isRtl ? 'لغتان (العربية + الإنجليزية)' : '2 languages (Arabic + English)',
                      isRtl ? 'جميع عملات الخليج (BHD, OMR, QAR)' : 'All GCC currencies (BHD, OMR, QAR)',
                      isRtl ? 'بيكسل التتبع الإعلاني' : 'Tracking pixels',
                    ].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5">
                      <Bot className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                      <span>
                        {growthExtraCredits
                          ? isRtl
                            ? '٥٠٠ رصيد ذكاء اصطناعي شهرياً'
                            : '500 AI credits per month'
                          : isRtl
                          ? '٢٥٠ رصيد ذكاء اصطناعي شهرياً'
                          : '250 AI credits per month'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                      <span className="inline-flex items-center gap-1.5">
                        <span>{isRtl ? 'إضافة أكواد مخصصة' : 'Custom code injection'}</span>
                        <span
                          title={
                            isRtl
                              ? 'إضافة أكواد التتبع والمحادثة والتحليلات المخصصة في الرأس أو التذييل'
                              : 'Add custom analytics scripts, chat widgets, or head/body tags'
                          }
                          className="text-[#476788] hover:text-[#0B1A2B] inline-flex"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                        </span>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* PLAN 3: ENTERPRISE — Screenshot 01 Frosted Double-Bezel Box */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="w-[84vw] max-w-[350px] sm:w-[335px] lg:w-auto shrink-0 snap-center lg:snap-align-none rounded-[26px] p-[6px] bg-[#FFFFFF]/75 border border-[#0B1A2B]/8 shadow-[0_14px_40px_rgba(11,53,88,0.06)] flex flex-col"
            >
              <div className="bg-[#FFFFFF] rounded-[20px] border border-[#0B1A2B]/8 p-6 sm:p-7 flex-1 flex flex-col">
                <div>
                  <h3 className="text-[1.75rem] font-semibold tracking-[-0.025em] text-[#0B1A2B]">
                    {isRtl ? 'المؤسسات · Enterprise' : 'Enterprise'}
                  </h3>

                  <div className="mt-2.5 h-5 flex items-center">
                    <span className="text-[12.5px] font-medium text-[#476788]">
                      {isRtl ? 'حلول مؤسسية متكاملة' : 'Dedicated GCC infrastructure'}
                    </span>
                  </div>

                  <p className="text-[13.5px] text-[#476788] mt-3 min-h-[38px]">
                    {isRtl
                      ? 'مصممة للعلامات التجارية الكبرى والوكالات'
                      : 'Tailored for large brands and agencies'}
                  </p>

                  <div className="mt-5 mb-6 flex flex-wrap items-baseline gap-2">
                    <span className="text-[13px] text-[#476788]">
                      {isRtl ? 'يبدأ من' : 'Starts at'}
                    </span>
                    <span className="option4-editorial-title text-[2.95rem] font-semibold tracking-[-0.032em] text-[#0B1A2B] leading-none">
                      {isRtl ? 'مخصّص' : 'Custom'}
                    </span>
                    <div
                      className="relative inline-flex items-center"
                      onMouseEnter={() => setOpenTooltipPlan('enterprise')}
                      onMouseLeave={() =>
                        setOpenTooltipPlan((cur) => (cur === 'enterprise' ? null : cur))
                      }
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTooltipPlan((cur) => (cur === 'enterprise' ? null : 'enterprise'))
                        }
                        aria-expanded={openTooltipPlan === 'enterprise'}
                        className="text-[13px] font-medium text-[#476788] border-b border-dotted border-[#476788]/75 hover:text-[#0B1A2B] hover:border-[#0B1A2B] transition-colors cursor-help pb-0.5"
                      >
                        {isRtl ? '/ سنوياً' : '/ yr'}
                      </button>

                      <AnimatePresence>
                        {openTooltipPlan === 'enterprise' && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.96 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            dir={isRtl ? 'rtl' : 'ltr'}
                            className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-3 w-56 sm:w-64 max-w-[calc(100vw-3rem)] z-30 rounded-[10px] bg-[#0B1A2B] text-[#FFFFFF] text-[12px] leading-[1.45] p-3.5 shadow-[0_16px_38px_rgba(11,26,43,0.3)] pointer-events-none text-start"
                          >
                            {isRtl
                              ? 'تسعير سنوي مخصص حسب عدد الفروع والمتاجر والربط مع أنظمة ERP مثل Odoo.'
                              : 'Custom annual pricing based on store count, ERP connectors like Odoo, and SLA requirements.'}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0B1A2B]"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'contact',
                        subject: isRtl ? 'خطة المؤسسات · Enterprise' : 'Enterprise Plan',
                      })
                    }
                    className="w-full min-h-[44px] py-3 px-4 rounded-xl border border-[#0B1A2B]/25 hover:border-[#0B1A2B] hover:bg-[#F8FAFC] text-[#0B1A2B] text-[14px] font-medium flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>{isRtl ? 'تواصل معنا' : 'Contact us'}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <div className="mt-7 pt-6 border-t border-[#0B1A2B]/10 flex-1">
                  <p className="text-[12.5px] text-[#476788] mb-3">
                    {isRtl ? 'كل مزايا النمو، بالإضافة إلى:' : 'Everything in Growth, and:'}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0B1A2B] mb-4">
                    <span className="w-6 h-6 rounded-md bg-[#EBF3FF] text-[#006BFF] flex items-center justify-center shrink-0">
                      <Building2 className="w-3.5 h-3.5" />
                    </span>
                    <span>{isRtl ? 'حلول المؤسسات' : 'Enterprise Scale'}</span>
                  </div>

                  <ul className="space-y-2.5 text-[13.5px] text-[#0B1A2B]">
                    {[
                      isRtl ? 'كل مزايا باقة النمو' : 'Everything in Growth',
                      isRtl ? 'ربط مخصص مع الأنظمة (مثل Odoo)' : 'Custom integrations (e.g. Odoo)',
                      isRtl ? 'خوادم وبنية تحتية مخصصة' : 'Dedicated servers & infrastructure',
                      isRtl ? 'إدارة عدة متاجر من لوحة واحدة' : 'Multi-store management',
                      isRtl ? 'مسارات ذكاء اصطناعي مخصصة' : 'Custom AI workflows',
                      isRtl ? 'اتفاقية مستوى خدمة وضمان استقرار' : 'SLA & uptime guarantee',
                      isRtl ? 'فريق مخصص لحسابك' : 'Dedicated team for your account',
                      isRtl ? 'تأهيل كامل وتدريب للفريق' : 'Full onboarding & team training',
                    ].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#006BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="text-center text-[12.5px] text-[#476788] mt-10">
            {isRtl
              ? 'ابدأ مجاناً للأبد أو اختر باقة النمو بدون عمولات مبيعات · دعم فني شامل'
              : 'Start free forever or upgrade to Growth for 0% sales commission · Full support included'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8: INTEGRATIONS GRID ("Connect JARA with your favorite tools")
          ==================================================================== */}
      <section id="integrations" className="py-12 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#476788] mb-3">
              {isRtl ? 'منظومة متكاملة' : '150+ INTEGRATIONS'}
            </p>
            <h2 className="option4-section-heading text-[1.95rem] sm:text-[3rem] text-[#0B3558] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] mb-3">
              {isRtl ? 'اربط جارة بأدواتك المفضلة' : 'Connect JARA with your favorite tools'}
            </h2>
            <p className="text-sm sm:text-base text-[#476788] leading-relaxed mb-4">
              {content.ecosystem.description}
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'info',
                  title: content.ecosystem.modalTitle,
                  category: content.ecosystem.modalCategory,
                  body: content.ecosystem.modalBody,
                })
              }
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#0B3558] hover:text-[#006BFF] transition-colors cursor-pointer"
            >
              <span>{content.ecosystem.cta}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* 2-Row Clean White Rounded Integration Tiles (Horizontal Scroller on Mobile, Wrapped Grid on Desktop) */}
          <div className="grid grid-flow-col grid-rows-2 auto-cols-max sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-3 sm:gap-4 max-w-4xl overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 sm:mx-auto px-4 sm:px-0 py-2 mb-6 sm:mb-10">
            {INTEGRATION_TILES.map((tile, tileIdx) => {
              const Icon = tile.Icon;
              return (
                <motion.button
                  key={tile.label}
                  type="button"
                  aria-label={tile.label}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.34,
                    delay: tileIdx * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5, scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    onOpenModal({
                      type: 'info',
                      title: content.ecosystem.modalTitle,
                      category: tile.label,
                      body: content.ecosystem.modalBody,
                    })
                  }
                  className="snap-start w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFFFFF] border border-[#0B3558]/8 shadow-[0_6px_20px_rgba(11,53,88,0.06)] hover:shadow-md flex items-center justify-center transition-shadow cursor-pointer"
                >
                  <span className={`w-9 h-9 rounded-xl ${tile.bg} ${tile.color} flex items-center justify-center`}>
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.9} />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* 2 Wide Suite Cards (Horizontal Snap Carousel on Mobile) */}
          <div className="flex md:grid md:grid-cols-2 gap-4 md:gap-5 max-w-4xl overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 md:mx-auto px-4 md:px-0 pb-2 md:pb-0">
            {content.ecosystem.categories.slice(0, 2).map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() =>
                  onOpenModal({
                    type: 'info',
                    title: cat.title,
                    category: content.ecosystem.modalCategory,
                    body: [cat.summary, ...cat.items],
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenModal({
                      type: 'info',
                      title: cat.title,
                      category: content.ecosystem.modalCategory,
                      body: [cat.summary, ...cat.items],
                    });
                  }
                }}
                className="group w-[84%] sm:w-[68%] md:w-auto shrink-0 snap-start bg-[#F8FAFC] hover:bg-[#F4F8FB] border border-[#0B3558]/8 rounded-2xl p-5 sm:p-6 flex items-start justify-between gap-4 transition-colors cursor-pointer"
              >
                <div>
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center mb-4 ${
                      idx === 0 ? 'bg-[#EBF3FF] text-[#006BFF]' : 'bg-[#E6F4F1] text-[#0D9488]'
                    }`}
                  >
                    {idx === 0 ? <CreditCard className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
                  </span>
                  <h3 className="calendly-display text-lg font-medium tracking-[-0.02em] text-[#0B3558] mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#476788] leading-relaxed">{cat.summary}</p>
                </div>
                <span className="w-7 h-7 rounded-lg border border-[#0B3558]/12 bg-[#FFFFFF] text-[#0B3558] group-hover:text-[#006BFF] flex items-center justify-center shrink-0">
                  <ArrowUpRight className={`w-4 h-4 ${isRtl ? '-scale-x-100' : ''}`} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 9: BOTTOM CTA + INSTAGRAM INPUT + 3-PANEL CUTOUT SHOWCASE
          ==================================================================== */}
      <section className="pt-12 sm:pt-20 pb-8 sm:pb-14 bg-[#FFFFFF] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#476788] mb-3">
            {isRtl ? 'ابدأ الآن' : 'GET STARTED'}
          </p>
          <h2 className="option4-section-heading text-[1.95rem] sm:text-[3.25rem] text-[#0B3558] leading-[1.1] sm:leading-[1.08] tracking-[-0.032em] max-w-2xl mx-auto mb-4">
            {content.finalCta.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#476788] leading-relaxed max-w-xl mx-auto mb-6 sm:mb-7">
            {content.finalCta.description}
          </p>

          {/* Hero-Matched Instagram Quick-Launch Bar (Screenshot 02) */}
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              const cleaned = bottomIgLink.trim();
              onOpenModal({
                type: 'signup',
                plan: content.pricing.plans[0].name,
                source: cleaned
                  ? `Option 4 Bottom Instagram Setup (${cleaned})`
                  : 'Option 4 Bottom CTA',
              });
            }}
            className="max-w-[620px] mx-auto mb-3.5 rounded-[14px] p-1.5 bg-[#FFFFFF] shadow-[0_14px_40px_rgba(11,53,88,0.12)] border border-[#0B3558]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5"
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
                  <linearGradient
                    id="opt4-bottom-ig-grad"
                    x1="2"
                    y1="22"
                    x2="22"
                    y2="2"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#F58529" />
                    <stop offset="35%" stopColor="#DD2A7B" />
                    <stop offset="70%" stopColor="#8134AF" />
                    <stop offset="100%" stopColor="#515BD4" />
                  </linearGradient>
                </defs>
                <rect
                  x="2.5"
                  y="2.5"
                  width="19"
                  height="19"
                  rx="5.5"
                  stroke="url(#opt4-bottom-ig-grad)"
                  strokeWidth="2.1"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4.2"
                  stroke="url(#opt4-bottom-ig-grad)"
                  strokeWidth="2.1"
                />
                <circle cx="17.3" cy="6.7" r="1.2" fill="url(#opt4-bottom-ig-grad)" />
              </svg>
              <input
                type="text"
                dir="ltr"
                value={bottomIgLink}
                onChange={(e) => setBottomIgLink(e.target.value)}
                placeholder="instagram.com/yourbrand"
                aria-label={isRtl ? 'رابط إنستغرام' : 'Instagram link'}
                className="w-full min-w-0 bg-transparent text-sm sm:text-[15px] font-medium text-[#0B3558] placeholder:text-[#476788]/65 focus:outline-none py-2.5 text-start"
              />
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-6 py-3 rounded-[10px] bg-[#0B1A2B] hover:bg-[#006BFF] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {isRtl ? 'ابدأ مجاناً' : 'Start for Free'}
            </button>
          </form>

          <p className="text-[12px] sm:text-[12.5px] font-medium text-[#476788] mb-10 sm:mb-18">
            {isRtl
              ? 'أدخل رابط إنستغرام لإنشاء متجرك مجاناً للأبد · الترقية متاحة في أي وقت'
              : 'Drop your Instagram link to start free forever · Upgrade anytime'}
          </p>
        </div>

        {/* Calendly-Style 3-Panel Overlapping Cutout Strip (Swipeable Horizontal Scroller on Mobile) */}
        <div className="max-w-[1440px] mx-auto px-0 sm:px-2">
          <div className="flex md:grid md:grid-cols-12 gap-4 md:gap-5 lg:gap-7 items-end overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-4 md:px-0 pt-14 md:pt-12 pb-2 md:pb-0">
            {/* Left Peeking Pastel Panel with Transparent PNG Cutout */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  'linear-gradient(135deg, #D5E8FB 0%, #F7DDD8 54%, #B5CEF6 100%)',
              }}
              className="order-2 md:order-1 w-[74vw] max-w-[290px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-3 relative h-[240px] md:h-[250px] lg:h-[285px] rounded-[24px] md:rounded-none md:rounded-e-[28px] overflow-visible flex items-end justify-center md:justify-end md:pe-3 lg:pe-5 shadow-[0_18px_46px_rgba(11,53,88,0.08)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 opacity-45"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.65) 0 3px, transparent 3px 13px)',
                }}
              />
              <img
                src={cutoutMerchantLeftImg}
                alt={isRtl ? 'صاحبة متجر تحمل طرد طلبات' : 'GCC boutique founder holding order parcel'}
                referrerPolicy="no-referrer"
                className="relative z-10 h-[280px] md:h-[305px] lg:h-[345px] w-auto max-w-none object-contain object-bottom select-none pointer-events-none drop-shadow-[0_12px_28px_rgba(11,53,88,0.14)]"
              />
            </motion.div>

            {/* Center Wide Sky-Blue Spotlight Panel with Transparent PNG Lady Holding Laptop */}
            <motion.div
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  'linear-gradient(155deg, #91BFFA 0%, #BBEAF7 48%, #347CE8 100%)',
              }}
              className="order-1 md:order-2 w-[86vw] max-w-[380px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-6 relative h-[250px] sm:h-[325px] lg:h-[350px] rounded-[24px] sm:rounded-[28px] overflow-visible flex items-end justify-center shadow-[0_24px_64px_rgba(11,53,88,0.15)]"
            >
              {/* Vertical Translucent Lavender/White Stripe Band */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-28 sm:h-32 opacity-40"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.62) 0 4px, transparent 4px 16px)',
                }}
              />

              {/* Background-Free Transparent PNG Cutout: Woman with Laptop Rising Above Card Top */}
              <motion.img
                src={cutoutLadyLaptopImg}
                alt={isRtl ? 'صاحبة متجر تدير مبيعاتها عبر اللابتوب' : 'GCC merchant managing her online store on a laptop'}
                referrerPolicy="no-referrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 h-[295px] sm:h-[385px] lg:h-[420px] w-auto max-w-[92%] object-contain object-bottom select-none drop-shadow-[0_18px_40px_rgba(11,53,88,0.18)]"
              />

              {/* Screenshot 03 Connected White Pill Overlay: [Icon] — [Store] — [Launched] */}
              <div
                dir="ltr"
                className="absolute bottom-6 sm:bottom-13 left-1/2 -translate-x-1/2 z-20 scale-[0.86] sm:scale-100 origin-bottom flex items-center justify-center whitespace-nowrap drop-shadow-[0_12px_28px_rgba(11,26,43,0.18)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] flex items-center justify-center shrink-0 p-1.5">
                  <span className="w-full h-full rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center">
                    <Store className="w-4.5 h-4.5" strokeWidth={2.1} />
                  </span>
                </div>

                <BridgeConnector className="w-4 h-10" />

                <div className="h-12 px-4 sm:px-5 rounded-2xl bg-[#FFFFFF] flex items-center justify-center">
                  <span className="text-[1.1rem] sm:text-[1.28rem] font-semibold tracking-[-0.025em] text-[#0B1A2B]">
                    {isRtl ? 'المتجر' : 'Store'}
                  </span>
                </div>

                <BridgeConnector className="w-4 h-10" />

                <div className="h-12 px-4 sm:px-5 rounded-2xl bg-[#FFFFFF] flex items-center justify-center">
                  <span
                    style={{
                      fontFamily: isRtl ? undefined : '"Newsreader", Georgia, serif',
                    }}
                    className="text-[1.18rem] sm:text-[1.4rem] font-normal tracking-[-0.015em] text-[#0B1A2B]"
                  >
                    {isRtl ? 'جاهز للطلب' : 'Launched'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Peeking Deep-Navy Horizontal-Striped Panel with Transparent PNG Cutout */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  'linear-gradient(160deg, #061D42 0%, #1F407D 45%, #D9C4DC 82%, #F3D9D4 100%)',
              }}
              className="order-3 w-[74vw] max-w-[290px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-3 relative h-[240px] md:h-[250px] lg:h-[285px] rounded-[24px] md:rounded-none md:rounded-s-[28px] overflow-visible flex items-end justify-center md:justify-start md:ps-3 lg:ps-5 shadow-[0_18px_46px_rgba(11,53,88,0.12)]"
            >
              {/* Horizontal Electric-Blue Stripe Bars Motif */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-28 opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(180deg, #4D9BFF 0 6px, transparent 6px 14px)',
                }}
              />
              <img
                src={cutoutMerchantRightImg}
                alt={isRtl ? 'تاجرة تتابع الطلبات من الجوال' : 'Merchant reviewing live storefront orders on mobile'}
                referrerPolicy="no-referrer"
                className="relative z-10 h-[280px] md:h-[305px] lg:h-[345px] w-auto max-w-none object-contain object-bottom select-none pointer-events-none drop-shadow-[0_14px_30px_rgba(6,29,66,0.28)]"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
