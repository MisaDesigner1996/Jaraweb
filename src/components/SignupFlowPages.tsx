import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Link2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Locale } from '../data/jaraContent';

interface SignupFlowPagesProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  source?: string;
  onClose: () => void;
  onSwitchToLogin: () => void;
  onContactEnterprise: () => void;
}

type SignupStep = 'paste-link' | 'building' | 'preview' | 'claim' | 'verify' | 'plan';
type PhoneScreen = 'home' | 'cart' | 'checkout-done';

function extractPrefilledLink(source?: string): string {
  if (!source) return '';
  const match = source.match(/\(([^)]+)\)/);
  return match?.[1]?.trim() || '';
}

function deriveStoreDisplayName(rawLink: string, fallback: string): string {
  const cleaned = rawLink
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
  if (!cleaned) return fallback;
  const parts = cleaned.split('/').filter(Boolean);
  const handle = parts.length > 1 ? parts[parts.length - 1] : parts[0];
  const normalized = handle.replace(/^@/, '');
  return normalized || fallback;
}

export function SignupFlowPages({
  locale,
  onChangeLocale,
  source,
  onClose,
  onSwitchToLogin,
  onContactEnterprise,
}: SignupFlowPagesProps) {
  const isRtl = locale === 'ar';
  const dirFactor = isRtl ? -1 : 1;
  const [step, setStep] = useState<SignupStep>('paste-link');
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [storeLink, setStoreLink] = useState(() => extractPrefilledLink(source));

  const navigateStep = (next: SignupStep, direction: 1 | -1 = 1) => {
    setNavDirection(direction);
    setStep(next);
  };
  const [linkError, setLinkError] = useState('');
  const [buildMode, setBuildMode] = useState<'link' | 'skip'>('link');
  const [buildStage, setBuildStage] = useState(0);

  // Interactive phone storefront state for Step 3
  const [phoneScreen, setPhoneScreen] = useState<PhoneScreen>('home');
  const [cartItems, setCartItems] = useState<{ id: number; name: string; price: string }[]>([]);

  // Step 4: Claim your store account form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [claimError, setClaimError] = useState('');
  const [accountCreated, setAccountCreated] = useState<null | { method: 'google' | 'email'; label: string }>(null);
  const [legalDoc, setLegalDoc] = useState<null | 'terms' | 'privacy'>(null);

  // Step 5: Verify account (6-digit OTP) state
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Step 6: Choose your plan state (matching JARA homepage pricing)
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlanId, setSelectedPlanId] = useState<'free' | 'growth' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (legalDoc) {
          setLegalDoc(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, legalDoc]);

  useEffect(() => {
    if (step !== 'building') {
      setBuildStage(0);
      return;
    }

    const t1 = window.setTimeout(() => setBuildStage(1), 1300);
    const t2 = window.setTimeout(() => setBuildStage(2), 2600);
    const t3 = window.setTimeout(() => setBuildStage(3), 3900);
    const tDone = window.setTimeout(() => {
      setPhoneScreen('home');
      setCartItems([]);
      navigateStep('preview', 1);
    }, 4800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [step]);

  const handleSubmitLink = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = storeLink.trim();
    if (!cleaned) {
      setLinkError(
        isRtl
          ? 'أدخل رابط إنستغرام أو موقعك، أو اضغط المتابعة بدون إنستغرام.'
          : 'Enter your Instagram or website link, or choose Continue without Instagram.'
      );
      return;
    }
    setLinkError('');
    setBuildMode('link');
    navigateStep('building', 1);
  };

  const handleSkipInstagram = () => {
    setLinkError('');
    setBuildMode('skip');
    navigateStep('building', 1);
  };

  const handleAddSampleProduct = (id: number) => {
    const label = isRtl ? '[المنتج]' : '[Product]';
    const price = isRtl ? '[السعر]' : '[Price]';
    setCartItems((prev) => [...prev, { id, name: label, price }]);
  };

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const handleClaimGoogle = () => {
    setClaimError('');
    setAccountCreated({ method: 'google', label: 'Google' });
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpVerified(false);
    navigateStep('verify', 1);
  };

  const handleCreateAccount = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setClaimError(
        isRtl ? 'يُرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
      );
      return;
    }
    if (password.length < 8) {
      setClaimError(
        isRtl
          ? 'يجب أن تتكون كلمة المرور من ٨ أحرف على الأقل.'
          : 'Password must be at least 8 characters.'
      );
      return;
    }
    if (!agreedTerms) {
      setClaimError(
        isRtl
          ? 'يُرجى الموافقة على شروط الخدمة وسياسة الخصوصية للمتابعة.'
          : 'Please agree to the Terms of Service and Privacy Policy to continue.'
      );
      return;
    }
    setClaimError('');
    setAccountCreated({ method: 'email', label: trimmedEmail });
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpVerified(false);
    navigateStep('verify', 1);
  };

  const handleOtpChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (otpError) setOtpError('');
    if (otpVerified) setOtpVerified(false);
    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    setOtpError('');
    const focusIdx = Math.min(pasted.length, 5);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleVerifySubmit = (e: FormEvent) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError(
        isRtl
          ? 'يُرجى إدخال رمز التحقق المكوّن من ٦ أرقام كاملاً.'
          : 'Please enter the full 6-digit verification code.'
      );
      return;
    }
    setOtpError('');
    setOtpVerified(true);
    setSelectedPlanId(null);
    navigateStep('plan', 1);
  };

  const handleResendCode = () => {
    if (resendCooldown > 0) return;
    setOtpError('');
    setResendCooldown(30);
  };

  const progressPercents = [18, 46, 74, 96];
  const currentPercent = progressPercents[buildStage] ?? 18;

  const buildingStatuses =
    buildMode === 'link'
      ? isRtl
        ? [
            'جارٍ قراءة ملفك على إنستغرام',
            'جارٍ جمع صور منتجاتك',
            'جارٍ تنظيم كتالوج متجرك',
            'جارٍ تجهيز تصميم متجر جارة',
          ]
        : [
            'Reading your Instagram profile',
            'Gathering your product photos',
            'Organizing your product catalog',
            'Drafting your JARA storefront',
          ]
      : isRtl
      ? [
          'جارٍ تهيئة مساحة متجرك',
          'جارٍ تجهيز أقسام الكتالوج',
          'جارٍ إعداد تصميم المتجر',
          'جارٍ تحضير مسودة متجر جارة',
        ]
      : [
          'Setting up your store workspace',
          'Preparing starter catalog sections',
          'Configuring your storefront layout',
          'Drafting your JARA storefront',
        ];

  const buildingAgentMessage =
    buildMode === 'link'
      ? isRtl
        ? 'جارٍ الاتصال برابطك وقراءة النبذة التعريفية وجمع صور منتجاتك...'
        : 'Connecting to your link, reading your bio and gathering your product photos...'
      : isRtl
      ? 'جارٍ تجهيز مساحة عمل متجرك وهيكل القالب وكتالوج البداية...'
      : 'Preparing your store workspace, storefront layout and starter catalog...';

  const previewAgentMessage =
    phoneScreen === 'checkout-done'
      ? isRtl
        ? 'تمت تجربة الدفع بنجاح! اضغط "احجز متجري" لحفظ متجرك.'
        : 'Test checkout complete! Click "Claim my store" whenever you are ready.'
      : cartItems.length > 0
      ? isRtl
        ? 'تمت إضافة المنتج للسلة — افتح السلة داخل الهاتف لتجربة الدفع.'
        : 'Product added to cart — open the cart inside the phone to test checkout.'
      : isRtl
      ? 'مسودة متجرك جاهزة. اضغط على أي منتج لتجربة السلة والدفع.'
      : 'Your store draft is ready. Tap any product to test the cart and checkout.';

  const claimAgentMessage = accountCreated
    ? isRtl
      ? `تم إنشاء حسابك (${accountCreated.label}) وحفظ مسودة متجرك بنجاح.`
      : `Account created (${accountCreated.label}) — your store draft is claimed and ready for the next step.`
    : isRtl
    ? 'تم حفظ مسودتك. أنشئ حسابك لتثبيت ملكية متجرك.'
    : 'Your draft is saved. Create your account to claim it.';

  const verifyAgentMessage = otpVerified
    ? isRtl
      ? 'تم تفعيل حسابك بنجاح — جاهز لإطلاق متجرك في الخطوة التالية.'
      : 'Account verified — ready for the next sign-up step.'
    : resendCooldown > 0
    ? isRtl
      ? 'تم إرسال رمز تحقق جديد إلى بريدك الإلكتروني.'
      : 'A fresh verification code is on its way to your inbox.'
    : isRtl
    ? 'فحص أمان سريع. رمز التحقق في طريقه إلى بريدك الإلكتروني.'
    : 'Quick security check. A code is on its way to your inbox.';

  const planAgentMessage = selectedPlanId
    ? selectedPlanId === 'growth'
      ? isRtl
        ? `تم اختيار باقة النمو (${billingCycle === 'yearly' ? '١١٠ د.ب / سنوياً' : '١١ د.ب / شهرياً'}) — جاهز لإطلاق متجرك!`
        : `Growth plan selected (${billingCycle === 'yearly' ? '110 BHD / year' : '11 BHD / month'}) — ready to launch your store!`
      : isRtl
      ? 'تم اختيار الباقة المجانية للأبد — متجرك جاهز للإطلاق!'
      : 'Free forever plan selected — your store is ready to launch!'
    : isRtl
    ? 'اختر باقة للانطلاق. مساعدوك الأذكياء جاهزون لتخصيص كل شيء.'
    : 'Pick a plan to go live. Your AI agents are ready to customize everything.';

  const targetEmailDisplay =
    accountCreated?.method === 'email' && accountCreated.label
      ? accountCreated.label
      : email.trim() || 'you@brand.com';

  const storeHeaderLabel =
    buildMode === 'link'
      ? deriveStoreDisplayName(storeLink, isRtl ? '[اسم المتجر]' : '[Store name]')
      : isRtl
      ? '[اسم المتجر]'
      : '[Store name]';

  const activeStepIndex =
    step === 'paste-link'
      ? 0
      : step === 'building'
      ? 1
      : step === 'preview'
      ? 2
      : step === 'claim'
      ? 3
      : step === 'verify'
      ? 4
      : 5;

  const stepTransitionVariants = {
    enter: ({ dir, rtlFactor }: { dir: 1 | -1; rtlFactor: number }) => ({
      opacity: 0,
      x: dir * rtlFactor * 26,
      scale: 0.992,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: ({ dir, rtlFactor }: { dir: 1 | -1; rtlFactor: number }) => ({
      opacity: 0,
      x: -dir * rtlFactor * 22,
      scale: 0.992,
    }),
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-dvh w-full relative overflow-y-auto overflow-x-hidden flex flex-col sm:items-center justify-start sm:justify-center px-2.5 py-3 sm:px-8 sm:py-10"
      style={{
        background:
          'radial-gradient(65% 55% at 15% 18%, rgba(56, 208, 224, 0.72) 0%, transparent 65%), radial-gradient(60% 60% at 88% 22%, rgba(28, 126, 232, 0.85) 0%, transparent 68%), radial-gradient(65% 60% at 85% 92%, rgba(182, 234, 240, 0.9) 0%, transparent 65%), linear-gradient(135deg, #27B6CE 0%, #3E95F2 50%, #7CCBEA 100%)',
      }}
    >
      {/* Centered Reference-Matched White Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className={`my-auto w-full mx-auto bg-[#FFFFFF] rounded-[20px] sm:rounded-[26px] shadow-[0_28px_80px_rgba(11,53,88,0.22)] px-4 py-5 sm:px-12 sm:py-9 lg:px-14 lg:py-10 transition-[max-width] duration-300 ease-out ${
          step === 'building' || step === 'preview' || step === 'plan'
            ? 'max-w-[1060px]'
            : 'max-w-[940px]'
        }`}
      >
        {/* Top Utility Row */}
        <div className="flex items-center justify-between gap-3 mb-4 sm:mb-8">
          <button
            type="button"
            onClick={() => {
              if (step === 'plan') {
                navigateStep('verify', -1);
              } else if (step === 'verify') {
                setOtpError('');
                navigateStep('claim', -1);
              } else if (step === 'claim') {
                setClaimError('');
                navigateStep('preview', -1);
              } else if (step === 'paste-link') {
                onClose();
              } else {
                navigateStep('paste-link', -1);
              }
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-2 -ms-2 text-[14px] font-medium text-[#476788] hover:text-[#0B1A2B] transition-colors cursor-pointer"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isRtl ? 'رجوع' : 'Back'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeLocale(isRtl ? 'en' : 'ar')}
            className="min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full border border-[#CBD5E1] hover:border-[#0B1A2B]/40 bg-[#FFFFFF] text-[13px] font-medium text-[#0B1A2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            EN · عربي
          </button>
        </div>

        <AnimatePresence mode="wait" custom={{ dir: navDirection, rtlFactor: dirFactor }}>
          <motion.div
            key={step}
            custom={{ dir: navDirection, rtlFactor: dirFactor }}
            variants={stepTransitionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 'paste-link' && (
          /* ================================================================
             STEP 1 OF 7: PASTE YOUR LINK
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <img
                src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                className="h-8 sm:h-10 w-auto object-contain mb-3.5 sm:mb-4 mix-blend-multiply"
              />

              <h1 className="text-[1.55rem] sm:text-[2.05rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.15] text-balance mb-2 sm:mb-2.5">
                {isRtl ? 'حوّل حسابك في إنستغرام إلى متجر' : 'Turn your Instagram into a store'}
              </h1>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[#476788] mb-5 sm:mb-7">
                {isRtl
                  ? 'أضف حسابك وستقوم جارة بإنشاء مسودة متجرك من منشوراتك.'
                  : 'Add your account and JARA will draft your store from your posts.'}
              </p>

              <form onSubmit={handleSubmitLink} noValidate>
                <div className="relative">
                  <label
                    htmlFor="jara-paste-ig-link"
                    className="absolute -top-2.5 start-3.5 bg-[#FFFFFF] px-1.5 text-[12px] font-medium text-[#006BFF] z-10"
                  >
                    {isRtl ? 'رابط إنستغرام أو الموقع الإلكتروني' : 'Instagram or website link'}
                  </label>
                  <div className="relative flex items-center">
                    <Link2
                      aria-hidden="true"
                      className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                    />
                    <input
                      id="jara-paste-ig-link"
                      type="text"
                      dir="ltr"
                      autoFocus
                      value={storeLink}
                      onChange={(e) => {
                        setStoreLink(e.target.value);
                        if (linkError) setLinkError('');
                      }}
                      placeholder="instagram.com/mystore"
                      className="w-full h-[50px] pl-10 pr-4 rounded-[10px] border-[1.5px] border-[#006BFF] ring-[3px] ring-[#006BFF]/14 text-[16px] sm:text-[15px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-shadow text-left"
                    />
                  </div>
                </div>

                {linkError && (
                  <p className="mt-2 text-[12.5px] text-[#DC2626]" role="alert">
                    {linkError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-4 w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                >
                  {isRtl ? 'أنشئ متجري' : 'Set up my store'}
                </button>
              </form>

              <button
                type="button"
                onClick={handleSkipInstagram}
                className="mt-3 w-full min-h-[48px] px-4 rounded-[10px] border border-[#0B1A2B]/35 hover:border-[#0B1A2B] hover:bg-[#F8FAFC] active:scale-[0.99] bg-[#FFFFFF] text-[#0B1A2B] text-[14.5px] font-semibold transition-all cursor-pointer"
              >
                {isRtl ? 'المتابعة بدون إنستغرام' : 'Continue without Instagram'}
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'متجرك' : 'YOUR STORE'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-4 sm:mb-6">
                  {isRtl ? 'أول عملية بيع على بُعد دقائق' : 'Your first sale is minutes away'}
                </h2>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5">
                      {isRtl
                        ? 'شاهدني أبني متجرك من رابطك مباشرة.'
                        : 'Watch me build your store from your link, live.'}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'building' && (
          /* ================================================================
             STEP 2 OF 7: AI BUILDING STORE
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
              <div
                aria-hidden="true"
                className="order-2 sm:order-1 w-[144px] sm:w-[168px] shrink-0 rounded-[26px] sm:rounded-[28px] border-[5px] border-[#0B1A2B] bg-[#FFFFFF] p-2.5 sm:p-3 shadow-[0_14px_34px_rgba(11,53,88,0.1)]"
              >
                <div
                  className={`h-2.5 w-16 sm:w-20 mx-auto rounded-full mb-2.5 sm:mb-3 transition-colors duration-500 ${
                    buildStage >= 1 ? 'bg-[#CBD5E1]' : 'bg-[#E2E8F0]'
                  }`}
                />
                <div
                  className={`h-[80px] sm:h-[96px] rounded-[10px] mb-2 sm:mb-2.5 transition-all duration-700 flex items-center justify-center ${
                    buildStage >= 1
                      ? 'bg-gradient-to-br from-[#EAF1FF] to-[#E3EBFA] border border-[#D4E1F7]'
                      : 'bg-[#ECEFF5] animate-pulse'
                  }`}
                />
                <div className="grid grid-cols-2 gap-2 mb-2.5 sm:mb-3">
                  <div
                    className={`h-[72px] sm:h-[88px] rounded-[9px] transition-all duration-700 ${
                      buildStage >= 2
                        ? 'bg-gradient-to-b from-[#EDF2FC] to-[#E5ECF9] border border-[#D8E2F5]'
                        : 'bg-[#ECEFF5] animate-pulse'
                    }`}
                  />
                  <div
                    className={`h-[72px] sm:h-[88px] rounded-[9px] transition-all duration-700 ${
                      buildStage >= 3
                        ? 'bg-gradient-to-b from-[#EDF2FC] to-[#E5ECF9] border border-[#D8E2F5]'
                        : 'bg-[#ECEFF5] animate-pulse'
                    }`}
                  />
                </div>
                <div className="h-3 sm:h-5" />
              </div>

              <div className="order-1 sm:order-2 flex-1 w-full text-center">
                <img
                  src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                  alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                  className="h-8 sm:h-10 w-auto object-contain mx-auto mb-4 sm:mb-5 mix-blend-multiply"
                />

                <div className="rounded-[14px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#DCE6F7] p-4 sm:p-5 text-start shadow-[0_6px_20px_rgba(11,53,88,0.04)]">
                  <div className="flex items-center gap-3 sm:gap-3.5 mb-3.5 sm:mb-4">
                    <div className="w-10 h-10 rounded-[10px] bg-[#FFFFFF] border border-[#E2E9F6] shadow-[0_4px_12px_rgba(11,53,88,0.05)] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-[#006BFF] animate-pulse" />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={buildStage}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#0B1A2B] leading-[1.35]"
                      >
                        {buildingStatuses[buildStage]}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={currentPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="w-full h-1.5 rounded-full bg-[#FFFFFF] overflow-hidden border border-[#E2E9F6]"
                  >
                    <motion.div
                      initial={{ width: '10%' }}
                      animate={{ width: `${currentPercent}%` }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#006BFF] to-[#3B82F6]"
                    />
                  </div>
                </div>

                <p className="mt-3 sm:mt-4 text-[13px] text-[#476788]">
                  {isRtl ? 'يستغرق هذا عادةً بضع دقائق.' : 'This usually takes a few minutes.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'متجرك' : 'YOUR STORE'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-4 sm:mb-6">
                  {isRtl ? 'أول عملية بيع على بُعد دقائق' : 'Your first sale is minutes away'}
                </h2>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5">
                      {buildingAgentMessage}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'preview' && (
          /* ================================================================
             STEP 3 OF 7: STORE PREVIEW
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
              <div className="w-[216px] sm:w-[196px] shrink-0 rounded-[28px] border-[5px] border-[#0B1A2B] bg-[#FFFFFF] p-3 shadow-[0_16px_38px_rgba(11,53,88,0.12)] flex flex-col min-h-[330px] justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2 px-0.5">
                    <span className="w-7" aria-hidden="true" />
                    <p className="text-[11px] sm:text-[10.5px] font-bold text-[#0B1A2B] truncate text-center">
                      {storeHeaderLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPhoneScreen(phoneScreen === 'cart' ? 'home' : 'cart')}
                      aria-label={isRtl ? 'سلة التسوق' : 'Cart'}
                      className="relative inline-flex items-center justify-center w-8 h-8 -me-1.5 text-[#0B1A2B] hover:text-[#006BFF] cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      {cartItems.length > 0 && (
                        <span className="absolute top-0.5 end-0.5 w-4 h-4 rounded-full bg-[#006BFF] text-[#FFFFFF] text-[9px] font-bold flex items-center justify-center">
                          {cartItems.length}
                        </span>
                      )}
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={phoneScreen}
                      initial={{ opacity: 0, x: 10 * dirFactor }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 * dirFactor }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {phoneScreen === 'home' && (
                        <>
                          <div className="rounded-[10px] bg-[#0B1A2B] text-[#FFFFFF] px-3 py-5 sm:py-6 text-center mb-2.5">
                            <p className="text-[12px] sm:text-[11.5px] font-semibold mb-2.5">
                              {isRtl ? 'مجموعة جديدة' : 'New collection'}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleAddSampleProduct(1)}
                              className="px-3.5 py-1.5 sm:py-1 rounded-[5px] border border-[#FFFFFF]/45 hover:border-[#FFFFFF] text-[10px] sm:text-[9.5px] font-medium text-[#FFFFFF] transition-colors cursor-pointer"
                            >
                              {isRtl ? 'تسوّق الآن' : 'Shop now'}
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {[1, 2].map((prodId) => (
                              <button
                                key={prodId}
                                type="button"
                                onClick={() => handleAddSampleProduct(prodId)}
                                className="text-start group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BFF] rounded-[8px] active:scale-[0.98] transition-transform"
                              >
                                <div className="h-[72px] sm:h-[70px] rounded-[8px] bg-[#ECEFF5] group-hover:bg-[#E2E9F6] border border-transparent group-hover:border-[#006BFF]/35 transition-colors mb-1.5 flex items-end justify-end p-1">
                                  <span className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-[9px] sm:text-[8.5px] font-semibold bg-[#FFFFFF] text-[#0B1A2B] px-1.5 py-0.5 rounded shadow-xs transition-opacity">
                                    + {isRtl ? 'أضف' : 'Add'}
                                  </span>
                                </div>
                                <p className="text-[10px] sm:text-[9.5px] leading-tight text-[#476788]">
                                  {isRtl ? '[المنتج]' : '[Product]'}
                                </p>
                                <p className="text-[10px] sm:text-[9.5px] leading-tight font-bold text-[#0B1A2B]">
                                  {isRtl ? '[السعر]' : '[Price]'}
                                </p>
                              </button>
                            ))}
                          </div>
                        </>
                      )}

                      {phoneScreen === 'cart' && (
                        <div className="py-1.5 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <p className="text-[11.5px] sm:text-[11px] font-bold text-[#0B1A2B]">
                              {isRtl ? 'سلة التسوق' : 'Your cart'}
                            </p>
                            <button
                              type="button"
                              onClick={() => setPhoneScreen('home')}
                              className="px-2 py-1 text-[10px] sm:text-[9.5px] text-[#006BFF] hover:underline cursor-pointer"
                            >
                              {isRtl ? 'رجوع' : 'Back'}
                            </button>
                          </div>

                          {cartItems.length === 0 ? (
                            <p className="text-[10.5px] sm:text-[10px] text-[#476788] py-8 text-center">
                              {isRtl
                                ? 'السلة فارغة. اضغط على منتج لإضافته.'
                                : 'Cart is empty. Tap a product to add it.'}
                            </p>
                          ) : (
                            <>
                              <div className="space-y-1.5 max-h-[125px] overflow-y-auto">
                                {cartItems.map((item, idx) => (
                                  <div
                                    key={`${item.id}-${idx}`}
                                    className="flex items-center justify-between p-2 sm:p-1.5 rounded-[7px] bg-[#F8FAFC] border border-[#E2E8F0]"
                                  >
                                    <span className="text-[10px] sm:text-[9.5px] font-medium text-[#0B1A2B]">
                                      {item.name} #{item.id}
                                    </span>
                                    <span className="text-[10px] sm:text-[9.5px] font-bold text-[#0B1A2B]">
                                      {item.price}
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => setPhoneScreen('checkout-done')}
                                className="w-full min-h-[38px] py-2 rounded-[8px] bg-[#0B1A2B] hover:bg-[#006BFF] text-[#FFFFFF] text-[11px] sm:text-[10px] font-semibold transition-colors cursor-pointer"
                              >
                                {isRtl ? 'إتمام الطلب' : 'Checkout'}
                              </button>
                            </>
                          )}
                        </div>
                      )}

                      {phoneScreen === 'checkout-done' && (
                        <div className="py-7 sm:py-8 text-center space-y-2.5">
                          <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#10B981]/15 text-[#10B981] flex items-center justify-center mx-auto">
                            <Check className="w-4 h-4" />
                          </div>
                          <p className="text-[11.5px] sm:text-[11px] font-bold text-[#0B1A2B]">
                            {isRtl ? 'تم تأكيد الطلب التجريبي' : 'Test order confirmed'}
                          </p>
                          <p className="text-[10px] sm:text-[9.5px] text-[#476788] px-2">
                            {isRtl
                              ? 'هكذا يتسوق عملاؤك في متجرك.'
                              : 'This is how customers check out on your store.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setCartItems([]);
                              setPhoneScreen('home');
                            }}
                            className="px-3.5 py-2 sm:py-1.5 rounded-[6px] border border-[#CBD5E1] text-[10px] sm:text-[9.5px] font-semibold text-[#0B1A2B] hover:bg-[#F8FAFC] cursor-pointer"
                          >
                            {isRtl ? 'تجربة مرة أخرى' : 'Test again'}
                          </button>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  {phoneScreen === 'home' && cartItems.length > 0 ? (
                    <motion.button
                      key="view-cart-btn"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      type="button"
                      onClick={() => setPhoneScreen('cart')}
                      className="mt-2.5 w-full min-h-[36px] py-1.5 px-3 rounded-[8px] bg-[#006BFF] text-[#FFFFFF] text-[11px] sm:text-[10px] font-semibold flex items-center justify-between cursor-pointer"
                    >
                      <span>{isRtl ? 'عرض السلة' : 'View cart'}</span>
                      <span>({cartItems.length})</span>
                    </motion.button>
                  ) : (
                    <div key="spacer" className="h-3" />
                  )}
                </AnimatePresence>
              </div>

              <div className="flex-1 w-full text-center sm:text-start">
                <img
                  src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                  alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                  className="h-8 sm:h-9 w-auto object-contain mx-auto sm:mx-0 mb-3 sm:mb-3.5 mix-blend-multiply"
                />

                <h1 className="text-[1.5rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.15] text-balance mb-2 sm:mb-2.5">
                  {isRtl ? 'متجرك جاهز' : 'Your store is ready'}
                </h1>

                <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[#476788] mb-5 sm:mb-6">
                  {isRtl
                    ? 'جرّبه الآن: أضف منتجاً إلى السلة وأكمل الدفع داخل الهاتف.'
                    : 'Try it: add a product to the cart and go through checkout inside the phone.'}
                </p>

                <button
                  type="button"
                  onClick={() => navigateStep('claim', 1)}
                  className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                >
                  {isRtl ? 'احجز متجري' : 'Claim my store'}
                </button>

                <p className="mt-3 text-[13px] text-[#476788] text-center">
                  {isRtl ? 'يمكنك تعديل كل شيء لاحقاً.' : 'You can edit everything afterwards.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'متجرك' : 'YOUR STORE'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-4 sm:mb-6">
                  {isRtl ? 'أول عملية بيع على بُعد دقائق' : 'Your first sale is minutes away'}
                </h2>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={previewAgentMessage}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5"
                      >
                        {previewAgentMessage}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'claim' && (
          /* ================================================================
             STEP 4 OF 7: CLAIM YOUR STORE (ACCOUNT CREATION)
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Account Form */}
            <div className="lg:col-span-6">
              <img
                src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                className="h-8 sm:h-10 w-auto object-contain mb-3 sm:mb-3.5 mix-blend-multiply"
              />

              <h1 className="text-[1.55rem] sm:text-[2.05rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.15] text-balance mb-2">
                {isRtl ? 'احجز متجرك' : 'Claim your store'}
              </h1>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.5] text-[#476788] mb-5">
                {isRtl
                  ? 'أنشئ حساباً للاحتفاظ بالمتجر الذي شاهدته للتو.'
                  : 'Create an account to keep the store you just saw.'}
              </p>

              {/* Continue with Google */}
              <button
                type="button"
                onClick={handleClaimGoogle}
                className="w-full min-h-[48px] sm:min-h-[46px] px-4 rounded-[10px] border border-[#0B1A2B]/35 hover:border-[#0B1A2B] hover:bg-[#F8FAFC] active:scale-[0.99] bg-[#FFFFFF] text-[#0B1A2B] text-[14px] font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>{isRtl ? 'المتابعة عبر Google' : 'Continue with Google'}</span>
              </button>

              <div className="my-4 flex items-center gap-3.5">
                <div className="h-px flex-1 bg-[#E2E8F0]" />
                <span className="text-[12.5px] text-[#476788] font-medium">
                  {isRtl ? 'أو' : 'or'}
                </span>
                <div className="h-px flex-1 bg-[#E2E8F0]" />
              </div>

              <form onSubmit={handleCreateAccount} noValidate className="space-y-3.5">
                {/* Email */}
                <div className="relative">
                  <label
                    htmlFor="jara-claim-email"
                    className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#006BFF] z-10"
                  >
                    {isRtl ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    id="jara-claim-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (claimError) setClaimError('');
                      if (accountCreated) setAccountCreated(null);
                    }}
                    placeholder="you@brand.com"
                    className="w-full h-[48px] sm:h-[46px] px-3.5 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <label
                    htmlFor="jara-claim-password"
                    className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#476788] z-10"
                  >
                    {isRtl ? 'كلمة المرور' : 'Password'}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="jara-claim-password"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (claimError) setClaimError('');
                        if (accountCreated) setAccountCreated(null);
                      }}
                      placeholder={isRtl ? '٨ أحرف على الأقل' : 'At least 8 characters'}
                      className="w-full h-[48px] sm:h-[46px] pl-3.5 pr-12 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-1 w-11 h-11 flex items-center justify-center text-[#64748B] hover:text-[#0B1A2B] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Phone number (optional) */}
                <div className="relative">
                  <label
                    htmlFor="jara-claim-phone"
                    className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#476788] z-10"
                  >
                    {isRtl ? 'رقم الهاتف (اختياري)' : 'Phone number (optional)'}
                  </label>
                  <input
                    id="jara-claim-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+973 0000 0000"
                    className="w-full h-[48px] sm:h-[46px] px-3.5 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                  />
                </div>

                {/* Terms Agreement */}
                <label className="flex items-start gap-2.5 py-1.5 cursor-pointer select-none min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => {
                      setAgreedTerms(e.target.checked);
                      if (claimError) setClaimError('');
                    }}
                    className="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 shrink-0 rounded border-[#CBD5E1] text-[#006BFF] focus:ring-[#006BFF] cursor-pointer"
                  />
                  <span className="text-[13px] sm:text-[12.5px] leading-[1.5] text-[#476788]">
                    {isRtl ? (
                      <>
                        أوافق على{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setLegalDoc('terms');
                          }}
                          className="text-[#006BFF] underline hover:text-[#0B3558] cursor-pointer"
                        >
                          شروط الخدمة
                        </button>{' '}
                        و{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setLegalDoc('privacy');
                          }}
                          className="text-[#006BFF] underline hover:text-[#0B3558] cursor-pointer"
                        >
                          سياسة الخصوصية
                        </button>
                      </>
                    ) : (
                      <>
                        I agree to the{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setLegalDoc('terms');
                          }}
                          className="text-[#006BFF] underline hover:text-[#0B3558] cursor-pointer"
                        >
                          Terms of Service
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setLegalDoc('privacy');
                          }}
                          className="text-[#006BFF] underline hover:text-[#0B3558] cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                      </>
                    )}
                  </span>
                </label>

                {claimError && (
                  <p className="text-[12.5px] text-[#DC2626]" role="alert">
                    {claimError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                >
                  {isRtl ? 'إنشاء حساب' : 'Create account'}
                </button>
              </form>

              {accountCreated && (
                <div className="mt-3.5 p-3 rounded-[10px] bg-[#F0F7FF] border border-[#BFDBFE] text-start text-[13px] text-[#0B1A2B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                  <span className="font-medium">
                    {isRtl
                      ? `تم حفظ الحساب (${accountCreated.label}) — جاهز للخطوة التالية.`
                      : `Account ready (${accountCreated.label}) — ready for the next sign-up step.`}
                  </span>
                </div>
              )}

              <p className="mt-3 text-center text-[13px] text-[#476788]">
                {isRtl ? 'لديك حساب بالفعل؟ ' : 'Already have an account? '}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="inline-flex items-center min-h-[44px] px-1 font-semibold text-[#006BFF] hover:underline cursor-pointer"
                >
                  {isRtl ? 'تسجيل الدخول' : 'Sign in'}
                </button>
              </p>
            </div>

            {/* Right Column: Account Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'الحساب' : 'ACCOUNT'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-3 sm:mb-4">
                  {isRtl ? '٣٠ ثانية تفصلك عن متجرك' : '30 seconds from your store'}
                </h2>

                <div className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B] mb-4 sm:mb-5">
                  <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                  <span>{isRtl ? 'تمت معاينة المتجر' : 'Store previewed'}</span>
                </div>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5">
                      {claimAgentMessage}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'verify' && (
          /* ================================================================
             STEP 5 OF 7: VERIFY ACCOUNT (6-DIGIT CODE)
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Elevated Verification Card */}
            <div className="lg:col-span-6">
              <img
                src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                className="h-8 sm:h-10 w-auto object-contain mx-auto lg:mx-0 mb-4 sm:mb-5 mix-blend-multiply"
              />

              <div className="rounded-[16px] border border-[#E2E9F6] bg-[#FFFFFF] p-4 sm:p-7 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                <h1 className="text-[1.45rem] sm:text-[1.85rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.16] text-balance mb-2">
                  {isRtl ? 'فعّل حسابك' : 'Activate your account'}
                </h1>

                <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#476788] mb-5 sm:mb-6">
                  {isRtl ? (
                    <>
                      أرسلنا رمزاً من ٦ أرقام إلى{' '}
                      <span dir="ltr" className="font-medium text-[#0B1A2B] break-all">
                        {targetEmailDisplay}
                      </span>
                      . قد يستغرق الوصول حتى ٣ دقائق.
                    </>
                  ) : (
                    <>
                      We sent a 6-digit code to{' '}
                      <span dir="ltr" className="font-medium text-[#0B1A2B] break-all">
                        {targetEmailDisplay}
                      </span>
                      . It may take up to 3 minutes.
                    </>
                  )}
                </p>

                <form onSubmit={handleVerifySubmit} noValidate>
                  <div
                    dir="ltr"
                    className="grid grid-cols-6 gap-1.5 sm:gap-2.5 mb-5"
                    aria-label={isRtl ? 'رمز التحقق من ٦ أرقام' : '6-digit verification code'}
                  >
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpInputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                        maxLength={1}
                        autoFocus={idx === 0}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        aria-label={`Digit ${idx + 1}`}
                        className="w-full h-[48px] sm:h-[54px] text-center text-[18px] font-bold text-[#0B1A2B] rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 bg-[#FFFFFF] outline-none transition-all tabular-nums"
                      />
                    ))}
                  </div>

                  {otpError && (
                    <p className="mb-3.5 text-[12.5px] text-[#DC2626]" role="alert">
                      {otpError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                  >
                    {isRtl ? 'متابعة' : 'Continue'}
                  </button>
                </form>

                {otpVerified && (
                  <div className="mt-4 p-3 rounded-[10px] bg-[#F0F7FF] border border-[#BFDBFE] text-start text-[13px] text-[#0B1A2B] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span className="font-medium">
                      {isRtl
                        ? 'تم التحقق من الحساب — جاهز للخطوة التالية.'
                        : 'Account verified — ready for the next sign-up step.'}
                    </span>
                  </div>
                )}

                <p className="mt-3 text-center text-[13px] text-[#476788]">
                  {isRtl ? 'لم يصلك الرمز؟ ' : 'Didn’t receive the code? '}
                  <button
                    type="button"
                    disabled={resendCooldown > 0}
                    onClick={handleResendCode}
                    className={`inline-flex items-center min-h-[44px] px-1.5 font-semibold transition-colors ${
                      resendCooldown > 0
                        ? 'text-[#94A3B8] cursor-default'
                        : 'text-[#006BFF] hover:underline cursor-pointer'
                    }`}
                  >
                    {resendCooldown > 0
                      ? isRtl
                        ? `إعادة الإرسال (${resendCooldown})`
                        : `Resend (${resendCooldown}s)`
                      : isRtl
                      ? 'إعادة الإرسال'
                      : 'Resend'}
                  </button>
                </p>
              </div>
            </div>

            {/* Right Column: Quick Check Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'فحص سريع' : 'QUICK CHECK'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-3.5 sm:mb-4">
                  {isRtl ? 'متجرك أوشك أن يصبح لك' : 'Almost yours'}
                </h2>

                <div className="space-y-2 mb-4 sm:mb-5">
                  <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span>{isRtl ? 'تمت معاينة المتجر' : 'Store previewed'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span>{isRtl ? 'تم إنشاء الحساب' : 'Account created'}</span>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5">
                      {verifyAgentMessage}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'plan' && (
          /* ================================================================
             STEP 6 OF 7: CHOOSE YOUR PLAN (Actual JARA Homepage Plans)
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-9 items-center">
            {/* Left/Main Column: Heading + Billing Toggle + 2 Plan Cards */}
            <div className="lg:col-span-7">
              <div className="text-center mb-5">
                <img
                  src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
                  alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
                  className="h-8 sm:h-9 w-auto object-contain mx-auto mb-3 mix-blend-multiply"
                />

                <h1 className="text-[1.5rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.15] text-balance mb-1.5">
                  {isRtl ? 'اختر باقتك' : 'Choose your plan'}
                </h1>

                <p className="text-[13.5px] sm:text-[14px] text-[#476788] mb-4">
                  {isRtl
                    ? 'اختر ما يناسبك اليوم. يمكنك التغيير في أي وقت.'
                    : 'Pick what fits today. You can change it anytime.'}
                </p>

                {/* Monthly / Yearly Billing Toggle */}
                <div className="inline-flex items-center p-1 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setBillingCycle('monthly')}
                    className={`min-h-[40px] sm:min-h-[36px] px-4 sm:px-3.5 py-1.5 rounded-full text-[13px] sm:text-[12.5px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      billingCycle === 'monthly'
                        ? 'bg-[#FFFFFF] text-[#0B1A2B] shadow-xs'
                        : 'text-[#476788] hover:text-[#0B1A2B]'
                    }`}
                  >
                    {isRtl ? 'دفع شهري' : 'Billed monthly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle('yearly')}
                    className={`min-h-[40px] sm:min-h-[36px] px-4 sm:px-3.5 py-1.5 rounded-full text-[13px] sm:text-[12.5px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      billingCycle === 'yearly'
                        ? 'bg-[#FFFFFF] text-[#0B1A2B] shadow-xs'
                        : 'text-[#476788] hover:text-[#0B1A2B]'
                    }`}
                  >
                    {isRtl ? 'دفع سنوي' : 'Billed yearly'}
                  </button>
                </div>
              </div>

              {/* Two Actual JARA Homepage Plan Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
                {/* Plan 1: Free */}
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-[16px] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 ${
                    selectedPlanId === 'free'
                      ? 'border-[1.5px] border-[#006BFF] ring-[3px] ring-[#006BFF]/12'
                      : 'border border-[#CBD5E1]'
                  }`}
                >
                  <div>
                    <div className="h-[26px] mb-2 flex items-center">
                      <span className="text-[11px] font-semibold text-[#476788]">
                        {isRtl ? 'مجانية للأبد · بدون بطاقة' : 'Free forever · No credit card'}
                      </span>
                    </div>

                    <h3 className="text-[1.15rem] font-bold tracking-[-0.02em] text-[#0B1A2B] mb-2">
                      {isRtl ? 'المجانية · Free' : 'Free'}
                    </h3>

                    <div className="flex items-baseline gap-1.5 mb-4" dir="ltr">
                      <span className="text-[2rem] font-bold tracking-[-0.03em] text-[#0B1A2B] tabular-nums leading-none">
                        0
                      </span>
                      <span className="text-[13px] font-medium text-[#476788]">
                        BHD / forever
                      </span>
                    </div>

                    <ul className="space-y-2 text-[13px] text-[#0B1A2B] mb-5">
                      {[
                        isRtl ? 'عدد غير محدود من المنتجات' : 'Unlimited products & custom domain',
                        isRtl ? '٢٥٠ رصيد ذكاء اصطناعي شهرياً' : '250 AI credits per month',
                        isRtl ? 'لغة واحدة وعملة واحدة' : '1 language · 1 currency',
                        isRtl ? 'بوابة دفع محلية ودعم واتساب' : 'Local payment gateway & WhatsApp',
                      ].map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#006BFF] shrink-0 mt-1" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      <li className="flex items-start gap-2 text-[#64748B]">
                        <Check className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-1" />
                        <span>{isRtl ? 'رسوم ١٪ عند إتمام الدفع' : '1% checkout fee'}</span>
                      </li>
                    </ul>
                  </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPlanId('free')}
                      className={`w-full min-h-[48px] sm:min-h-[44px] rounded-[10px] text-[14px] sm:text-[13.5px] font-semibold transition-all active:scale-[0.99] cursor-pointer ${
                        selectedPlanId === 'free'
                          ? 'bg-[#006BFF] text-[#FFFFFF]'
                          : 'border border-[#0B1A2B]/35 hover:border-[#0B1A2B] hover:bg-[#F8FAFC] bg-[#FFFFFF] text-[#0B1A2B]'
                      }`}
                    >
                      {selectedPlanId === 'free'
                        ? isRtl
                          ? 'تم اختيار الباقة'
                          : 'Selected'
                        : isRtl
                        ? 'اختر الباقة'
                        : 'Select plan'}
                    </button>
                  </motion.div>

                  {/* Plan 2: Growth (Most Popular) */}
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-[16px] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 ${
                      selectedPlanId === 'growth'
                        ? 'border-2 border-[#006BFF] ring-[3px] ring-[#006BFF]/16 shadow-[0_14px_34px_rgba(0,107,255,0.16)]'
                        : 'border-[1.5px] border-[#006BFF] shadow-[0_12px_30px_rgba(0,107,255,0.1)]'
                    }`}
                  >
                    <div>
                      <div className="h-[26px] mb-2 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#006BFF] text-[#FFFFFF] text-[11px] font-semibold">
                          {isRtl ? 'الأكثر طلباً' : 'Most popular'}
                        </span>
                        <AnimatePresence>
                          {billingCycle === 'yearly' && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.18 }}
                              className="px-2 py-0.5 rounded bg-[#EAECEF] text-[#0B1A2B] text-[10.5px] font-semibold"
                            >
                              {isRtl ? 'وفّر ١٧٪' : 'Save 17%'}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>

                      <h3 className="text-[1.15rem] font-bold tracking-[-0.02em] text-[#0B1A2B] mb-2">
                        {isRtl ? 'النمو · Growth' : 'Growth'}
                      </h3>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={billingCycle}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="flex items-baseline gap-1.5 mb-4"
                          dir="ltr"
                        >
                          <span className="text-[2rem] font-bold tracking-[-0.03em] text-[#0B1A2B] tabular-nums leading-none">
                            {billingCycle === 'yearly' ? '110' : '11'}
                          </span>
                          <span className="text-[13px] font-medium text-[#476788]">
                            {billingCycle === 'yearly' ? 'BHD / year' : 'BHD / month'}
                          </span>
                        </motion.div>
                      </AnimatePresence>

                    <ul className="space-y-2 text-[13px] text-[#0B1A2B] mb-5">
                      {[
                        isRtl ? 'كل مزايا المجانية + ٠٪ عمولة مبيعات' : 'Everything in Free · 0% commission',
                        isRtl ? 'لغتان (العربية + الإنجليزية)' : '2 languages (Arabic + English)',
                        isRtl ? 'جميع عملات الخليج (BHD, OMR, QAR)' : 'All GCC currencies (BHD, OMR, QAR)',
                        isRtl ? 'بيكسل التتبع وأكواد مخصصة' : 'Tracking pixels & custom code',
                        isRtl ? '٢٥٠ رصيد ذكاء اصطناعي شهرياً' : '250 AI credits per month',
                      ].map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#006BFF] shrink-0 mt-1" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPlanId('growth')}
                    className={`w-full min-h-[48px] sm:min-h-[44px] rounded-[10px] text-[14px] sm:text-[13.5px] font-semibold transition-all active:scale-[0.99] cursor-pointer ${
                      selectedPlanId === 'growth'
                        ? 'bg-[#006BFF] text-[#FFFFFF]'
                        : 'bg-[#0B1A2B] hover:bg-[#006BFF] text-[#FFFFFF]'
                    }`}
                  >
                    {selectedPlanId === 'growth'
                      ? isRtl
                        ? 'تم اختيار الباقة'
                        : 'Selected'
                      : isRtl
                      ? 'اختر الباقة'
                      : 'Select plan'}
                  </button>
                  </motion.div>
                </div>

                <AnimatePresence>
                  {selectedPlanId && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 p-3 rounded-[10px] bg-[#F0F7FF] border border-[#BFDBFE] text-start text-[13px] text-[#0B1A2B] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                      <span className="font-medium">
                        {selectedPlanId === 'growth'
                          ? isRtl
                            ? `تم اختيار باقة النمو (${billingCycle === 'yearly' ? '١١٠ د.ب / سنوياً' : '١١ د.ب / شهرياً'}) — جاهز للخطوة الأخيرة.`
                            : `Growth plan selected (${billingCycle === 'yearly' ? '110 BHD / year' : '11 BHD / month'}) — ready for the final step.`
                          : isRtl
                          ? 'تم اختيار الباقة المجانية للأبد — جاهز للخطوة الأخيرة.'
                          : 'Free forever plan selected — ready for the final step.'}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

              <p className="mt-3 text-center text-[13px] text-[#476788]">
                {isRtl ? 'تحتاج باقة أكبر لمتجرك؟ ' : 'Need something bigger? '}
                <button
                  type="button"
                  onClick={onContactEnterprise}
                  className="inline-flex items-center min-h-[44px] px-1 font-semibold text-[#006BFF] hover:underline cursor-pointer"
                >
                  {isRtl ? 'تواصل معنا' : 'Contact us'}
                </button>
              </p>
            </div>

            {/* Right Column: Last Step Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                    {isRtl ? 'الخطوة الأخيرة' : 'LAST STEP'}
                  </p>
                </div>

                <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-3.5 sm:mb-4">
                  {isRtl ? 'أطلق متجرك الآن' : 'Launch your store'}
                </h2>

                <div className="space-y-2 mb-4 sm:mb-5">
                  <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span>{isRtl ? 'تمت معاينة المتجر' : 'Store previewed'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span>{isRtl ? 'تم إنشاء الحساب' : 'Account created'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1A2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#006BFF] shrink-0" />
                    <span>{isRtl ? 'تم تأكيد البريد الإلكتروني' : 'Email verified'}</span>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={planAgentMessage}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#0B1A2B] pt-0.5"
                      >
                        {planAgentMessage}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 ps-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <p className="text-[12.5px] font-medium text-[#476788]">
                    {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom 7-Step Progress Indicator */}
        <div
          aria-label={
            isRtl
              ? `الخطوة ${activeStepIndex + 1} من ٧`
              : `Step ${activeStepIndex + 1} of 7`
          }
          className="mt-6 sm:mt-8 pt-1 sm:pt-2 flex items-center justify-center gap-1.5"
        >
          {Array.from({ length: 7 }).map((_, i) => {
            const isActive = i === activeStepIndex;
            return (
              <motion.span
                key={i}
                animate={{
                  width: isActive ? 24 : 10,
                  backgroundColor: isActive ? '#006BFF' : '#CBD5E1',
                }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="h-[3.5px] rounded-full"
              />
            );
          })}
        </div>
      </motion.div>

      {/* Inline Legal Quick Modal (preserves Step 4 form progress) */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1A2B]/45 backdrop-blur-xs"
            onClick={() => setLegalDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md bg-[#FFFFFF] rounded-2xl p-6 shadow-2xl border border-[#E2E8F0]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-[#0B1A2B] mb-2">
                {legalDoc === 'terms'
                  ? isRtl
                    ? 'شروط الخدمة'
                    : 'Terms of Service'
                  : isRtl
                  ? 'سياسة الخصوصية'
                  : 'Privacy Policy'}
              </h3>
              <p className="text-sm text-[#476788] leading-relaxed mb-5">
                {legalDoc === 'terms'
                  ? isRtl
                    ? 'باستخدام منصة جارة، تحتفظ بملكية كاملة لبيانات متجرك ومنتجاتك وعملائك، مع إمكانية الترقية أو الإلغاء في أي وقت.'
                    : 'By creating a JARA account, you retain full ownership of your storefront, product catalog, and customer records, with the freedom to upgrade or cancel anytime.'
                  : isRtl
                  ? 'تحمي جارة بيانات متجرك وعملائك بتشفير كامل ولا تشارك معلوماتك مع أي أطراف خارجية.'
                  : 'JARA encrypts your merchant and store data end-to-end and never sells or shares your store information with third parties.'}
              </p>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="w-full h-11 rounded-[10px] bg-[#0B1A2B] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3558] cursor-pointer"
              >
                {isRtl ? 'إغلاق' : 'Close'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
