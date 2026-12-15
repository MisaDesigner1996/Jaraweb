import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';
import type { Locale } from '../data/jaraContent';

interface SignInPageProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  onClose: () => void;
  onSwitchToSignup: () => void;
}

type SignInMode = 'password' | 'otp' | 'forgot';

export function SignInPage({
  locale,
  onChangeLocale,
  onClose,
  onSwitchToSignup,
}: SignInPageProps) {
  const isRtl = locale === 'ar';
  const [mode, setMode] = useState<SignInMode>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [resetSentEmail, setResetSentEmail] = useState<string | null>(null);

  // OTP sign-in state
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Animated agent preview index
  const [agentPromptIdx, setAgentPromptIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAgentPromptIdx((prev) => (prev + 1) % 3);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const agentExamples = isRtl
    ? [
        {
          question: 'كيف كانت المبيعات هذا الأسبوع؟',
          answer: 'ارتفعت الطلبات ١٨٪ هذا الأسبوع (٤٢ طلباً · ٦٨٤ د.ب). الأكثر مبيعاً: تشكيلة الحرير.',
        },
        {
          question: 'ما المنتجات التي أوشكت على النفاد؟',
          answer: '٣ منتجات تحتاج إعادة توفير قريباً. طقم هدايا زيت الزيتون متبقٍ منه وحدتان فقط.',
        },
        {
          question: 'هل توجد طلبات واتساب معلّقة؟',
          answer: 'تمت الإجابة على ٤ استفسارات تلقائياً، وعميلان جاهزان لإتمام رابط الدفع.',
        },
      ]
    : [
        {
          question: 'How did sales do this week?',
          answer: 'Orders are up 18% this week (42 orders · 684 BHD). Top seller: Silk Scarf Set.',
        },
        {
          question: 'Which products are running low?',
          answer: '3 products need restocking soon. The olive oil gift set has 2 units left. Want me to flag them?',
        },
        {
          question: 'Any pending WhatsApp orders?',
          answer: '4 customer inquiries answered automatically. 2 shoppers are ready for checkout links.',
        },
      ];

  const activeExample = agentExamples[agentPromptIdx];

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim();
    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setFormError(
        isRtl ? 'يُرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
      );
      return;
    }
    if (password.length < 6) {
      setFormError(
        isRtl
          ? 'يُرجى إدخال كلمة مرور من ٦ أحرف على الأقل.'
          : 'Please enter a password of at least 6 characters.'
      );
      return;
    }
    setFormError('');
    setSignedInUser(cleanedEmail);
  };

  const handleGoogleSignIn = () => {
    setFormError('');
    setSignedInUser('Google');
  };

  const handleSendOtp = (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim();
    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setFormError(
        isRtl ? 'يُرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
      );
      return;
    }
    if (!otpSent) {
      setFormError('');
      setOtpSent(true);
      return;
    }
    if (otpDigits.join('').length < 6) {
      setFormError(
        isRtl
          ? 'أدخل رمز التحقق المكوّن من ٦ أرقام كاملاً.'
          : 'Please enter the full 6-digit verification code.'
      );
      return;
    }
    setFormError('');
    setSignedInUser(cleanedEmail);
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim();
    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setFormError(
        isRtl ? 'يُرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
      );
      return;
    }
    setFormError('');
    setResetSentEmail(cleanedEmail);
  };

  const handleOtpDigit = (idx: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);
    if (formError) setFormError('');
    if (digit && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKey = (idx: number, e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtpDigits(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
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
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className="my-auto w-full max-w-[960px] mx-auto bg-[#FFFFFF] rounded-[20px] sm:rounded-[26px] shadow-[0_28px_80px_rgba(11,53,88,0.22)] px-4 py-5 sm:px-12 sm:py-9 lg:px-14 lg:py-10"
      >
        {/* Top Utility Row */}
        <div className="flex items-center justify-between gap-3 mb-4 sm:mb-8">
          <button
            type="button"
            onClick={() => {
              if (mode !== 'password') {
                setMode('password');
                setFormError('');
                setOtpSent(false);
                setResetSentEmail(null);
              } else {
                onClose();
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Left Column: Sign In Form */}
          <div className="lg:col-span-6">
            <img
              src="/assets/aistudio/pasted-image-2026-12-11T02-05-58_ec43447d.png"
              alt={isRtl ? 'شعار جارة' : 'JARA Logo'}
              className="h-8 sm:h-10 w-auto object-contain mb-3.5 sm:mb-4 mix-blend-multiply"
            />

            <h1 className="text-[1.55rem] sm:text-[2.05rem] font-bold tracking-[-0.03em] text-[#0B1A2B] leading-[1.15] text-balance mb-2">
              {mode === 'forgot'
                ? isRtl
                  ? 'إعادة تعيين كلمة المرور'
                  : 'Reset your password'
                : isRtl
                ? 'مرحباً بعودتك'
                : 'Welcome back'}
            </h1>

            <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[#476788] mb-5 sm:mb-6">
              {mode === 'forgot'
                ? isRtl
                  ? 'أدخل بريدك الإلكتروني وسنرسل لك رابط استعادة كلمة المرور.'
                  : 'Enter your email and we will send you a password reset link.'
                : isRtl
                ? 'سجّل الدخول للمتابعة إلى لوحة تحكم متجرك.'
                : 'Sign in to continue to your store dashboard.'}
            </p>

            <AnimatePresence mode="wait">
              {signedInUser ? (
                <motion.div
                  key="signed-in"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-[12px] bg-[#F0F7FF] border border-[#BFDBFE] text-[13.5px] text-[#0B1A2B] flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#006BFF] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        {isRtl ? 'تم تسجيل الدخول بنجاح' : 'Signed in successfully'}
                      </p>
                      <p className="text-[#476788] mt-0.5">
                        {isRtl
                          ? `مرحباً بك (${signedInUser}) — لوحة متجرك جاهزة.`
                          : `Welcome back (${signedInUser}) — your store dashboard is ready.`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] text-[#FFFFFF] text-[14.5px] font-semibold transition-colors cursor-pointer"
                  >
                    {isRtl ? 'العودة إلى جارة' : 'Return to JARA'}
                  </button>
                </motion.div>
              ) : mode === 'password' ? (
                <motion.div
                  key="mode-password"
                  initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? -14 : 14 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <form onSubmit={handlePasswordSubmit} noValidate className="space-y-4">
                    {/* Email */}
                    <div className="relative">
                      <label
                        htmlFor="jara-signin-email"
                        className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#006BFF] z-10"
                      >
                        {isRtl ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <div className="relative flex items-center">
                        <Mail
                          aria-hidden="true"
                          className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                        />
                        <input
                          id="jara-signin-email"
                          type="email"
                          dir="ltr"
                          autoFocus
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="you@brand.com"
                          className="w-full h-[48px] pl-10 pr-4 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <div className="relative">
                        <label
                          htmlFor="jara-signin-password"
                          className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#476788] z-10"
                        >
                          {isRtl ? 'كلمة المرور' : 'Password'}
                        </label>
                        <div className="relative flex items-center">
                          <Lock
                            aria-hidden="true"
                            className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                          />
                          <input
                            id="jara-signin-password"
                            type={showPassword ? 'text' : 'password'}
                            dir="ltr"
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              if (formError) setFormError('');
                            }}
                            placeholder={isRtl ? 'كلمة المرور الخاصة بك' : 'Your password'}
                            className="w-full h-[48px] pl-10 pr-12 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                          />
                          <button
                            type="button"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((p) => !p)}
                            className="absolute right-1 w-11 h-11 flex items-center justify-center text-[#64748B] hover:text-[#0B1A2B] cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="mt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setFormError('');
                            setResetSentEmail(null);
                            setMode('forgot');
                          }}
                          className="inline-flex items-center min-h-[40px] px-1 text-[12.5px] font-medium text-[#006BFF] hover:underline cursor-pointer"
                        >
                          {isRtl ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                        </button>
                      </div>
                    </div>

                    {formError && (
                      <p className="text-[12.5px] text-[#DC2626]" role="alert">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <span>{isRtl ? 'تسجيل الدخول' : 'Sign in'}</span>
                      <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                  </form>

                  <div className="my-4 flex items-center gap-3.5">
                    <div className="h-px flex-1 bg-[#E2E8F0]" />
                    <span className="text-[12.5px] text-[#476788] font-medium">
                      {isRtl ? 'أو' : 'or'}
                    </span>
                    <div className="h-px flex-1 bg-[#E2E8F0]" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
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

                  <div className="mt-3 text-center space-y-1">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setFormError('');
                          setOtpSent(false);
                          setOtpDigits(['', '', '', '', '', '']);
                          setMode('otp');
                        }}
                        className="inline-flex items-center min-h-[44px] px-2 text-[13px] font-medium text-[#006BFF] hover:underline cursor-pointer"
                      >
                        {isRtl ? 'تسجيل الدخول برمز تحقق' : 'Sign in with a verification code'}
                      </button>
                    </div>
                    <p className="text-[13px] text-[#476788]">
                      {isRtl ? 'ليس لديك حساب؟ ' : "Don't have an account? "}
                      <button
                        type="button"
                        onClick={onSwitchToSignup}
                        className="inline-flex items-center min-h-[44px] px-1 font-semibold text-[#006BFF] hover:underline cursor-pointer"
                      >
                        {isRtl ? 'أنشئ حساباً' : 'Create one'}
                      </button>
                    </p>
                  </div>
                </motion.div>
              ) : mode === 'otp' ? (
                <motion.div
                  key="mode-otp"
                  initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 14 : -14 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <form onSubmit={handleSendOtp} noValidate className="space-y-4">
                    <div className="relative">
                      <label
                        htmlFor="jara-otp-email"
                        className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#006BFF] z-10"
                      >
                        {isRtl ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <div className="relative flex items-center">
                        <Mail
                          aria-hidden="true"
                          className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                        />
                        <input
                          id="jara-otp-email"
                          type="email"
                          dir="ltr"
                          autoFocus
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="you@brand.com"
                          className="w-full h-[48px] pl-10 pr-4 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                        />
                      </div>
                    </div>

                    {otpSent && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <p className="text-[12.5px] text-[#476788] mb-2.5">
                          {isRtl
                            ? 'أدخل رمز التحقق المرسل إلى بريدك:'
                            : 'Enter the 6-digit code sent to your email:'}
                        </p>
                        <div dir="ltr" className="grid grid-cols-6 gap-1.5 sm:gap-2">
                          {otpDigits.map((d, i) => (
                            <input
                              key={i}
                              ref={(el) => {
                                otpRefs.current[i] = el;
                              }}
                              type="text"
                              inputMode="numeric"
                              autoComplete={i === 0 ? 'one-time-code' : 'off'}
                              maxLength={1}
                              value={d}
                              onChange={(e) => handleOtpDigit(i, e.target.value)}
                              onKeyDown={(e) => handleOtpKey(i, e)}
                              onPaste={handleOtpPaste}
                              aria-label={`Code digit ${i + 1}`}
                              className="w-full h-[48px] text-center text-[18px] font-bold text-[#0B1A2B] rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 outline-none tabular-nums"
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {formError && (
                      <p className="text-[12.5px] text-[#DC2626]" role="alert">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                    >
                      {otpSent
                        ? isRtl
                          ? 'تحقق وسجّل الدخول'
                          : 'Verify & sign in'
                        : isRtl
                        ? 'إرسال رمز التحقق'
                        : 'Send verification code'}
                    </button>
                  </form>

                  <p className="mt-3 text-center text-[13px] text-[#476788]">
                    <button
                      type="button"
                      onClick={() => {
                        setFormError('');
                        setMode('password');
                      }}
                      className="inline-flex items-center min-h-[44px] px-2 font-semibold text-[#006BFF] hover:underline cursor-pointer"
                    >
                      {isRtl ? 'تسجيل الدخول بكلمة المرور' : 'Sign in with password instead'}
                    </button>
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="mode-forgot"
                  initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 14 : -14 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {resetSentEmail ? (
                    <div className="space-y-4">
                      <div className="p-4 rounded-[12px] bg-[#F0F7FF] border border-[#BFDBFE] text-[13.5px] text-[#0B1A2B] flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-[#006BFF] shrink-0 mt-0.5" />
                        <span>
                          {isRtl
                            ? `أرسلنا رابط إعادة تعيين كلمة المرور إلى ${resetSentEmail}.`
                            : `We sent a password reset link to ${resetSentEmail}.`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setResetSentEmail(null);
                          setMode('password');
                        }}
                        className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                      >
                        {isRtl ? 'العودة لتسجيل الدخول' : 'Back to sign in'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
                      <div className="relative">
                        <label
                          htmlFor="jara-forgot-email"
                          className="absolute -top-2 start-3 bg-[#FFFFFF] px-1 text-[11.5px] font-medium text-[#006BFF] z-10"
                        >
                          {isRtl ? 'البريد الإلكتروني' : 'Email'}
                        </label>
                        <div className="relative flex items-center">
                          <Mail
                            aria-hidden="true"
                            className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                          />
                          <input
                            id="jara-forgot-email"
                            type="email"
                            dir="ltr"
                            autoFocus
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (formError) setFormError('');
                            }}
                            placeholder="you@brand.com"
                            className="w-full h-[48px] pl-10 pr-4 rounded-[10px] border border-[#CBD5E1] focus:border-[#006BFF] focus:ring-[3px] focus:ring-[#006BFF]/14 text-[16px] sm:text-[14.5px] text-[#0B1A2B] placeholder:text-[#64748B] bg-[#FFFFFF] outline-none transition-all text-left"
                          />
                        </div>
                      </div>

                      {formError && (
                        <p className="text-[12.5px] text-[#DC2626]" role="alert">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full min-h-[48px] rounded-[10px] bg-[#0B1A2B] hover:bg-[#0B3558] active:scale-[0.99] text-[#FFFFFF] text-[14.5px] font-semibold transition-all cursor-pointer"
                      >
                        {isRtl ? 'إرسال رابط الاستعادة' : 'Send reset link'}
                      </button>

                      <p className="text-center text-[13px] text-[#476788]">
                        <button
                          type="button"
                          onClick={() => {
                            setFormError('');
                            setMode('password');
                          }}
                          className="inline-flex items-center min-h-[44px] px-2 font-semibold text-[#006BFF] hover:underline cursor-pointer"
                        >
                          {isRtl ? 'العودة لتسجيل الدخول' : 'Back to sign in'}
                        </button>
                      </p>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: YOUR AI ASSISTANT Live Showcase */}
          <div className="lg:col-span-6">
            <div className="rounded-[16px] sm:rounded-[18px] bg-gradient-to-br from-[#F4F7FF] via-[#F7F8FE] to-[#EEF4FF] border border-[#E2E9F6] p-4 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#006BFF]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#006BFF]">
                  {isRtl ? 'مساعدك الذكي' : 'YOUR AI ASSISTANT'}
                </p>
              </div>

              <h2 className="text-[1.35rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B1A2B] mb-2">
                {isRtl ? 'وكلاء ذكاء يديرون تجارتك' : 'Agents that run your business'}
              </h2>

              <p className="text-[13.5px] leading-[1.55] text-[#476788] mb-4 sm:mb-5">
                {isRtl
                  ? 'أربعة مساعدين متخصصين يديرون متجرك بينما تركز أنت على النمو.'
                  : 'Four specialized agents run your store while you focus on growth.'}
              </p>

              {/* Interactive Prompt Tabs */}
              <div className="flex flex-wrap gap-1.5 mb-3.5">
                {agentExamples.map((item, idx) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => setAgentPromptIdx(idx)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-[9px] text-[12px] font-medium transition-all cursor-pointer text-start ${
                      agentPromptIdx === idx
                        ? 'bg-[#006BFF] text-[#FFFFFF] shadow-xs'
                        : 'bg-[#FFFFFF]/85 text-[#476788] border border-[#DCE5F4] hover:text-[#0B1A2B]'
                    }`}
                  >
                    {item.question}
                  </button>
                ))}
              </div>

              {/* Animated Agent Response Bubble */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={agentPromptIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#FFFFFF] rounded-[14px] border border-[#DCE5F4] p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(11,53,88,0.06)]"
                >
                  <p className="text-[13px] font-bold text-[#0B1A2B] mb-2">
                    {activeExample.question}
                  </p>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-[#FFFFFF] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(59,130,246,0.28)]">
                      j
                    </div>
                    <p className="text-[13.5px] leading-[1.58] text-[#476788] pt-0.5">
                      {activeExample.answer}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-3 flex items-center gap-2 ps-1">
                <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                <p className="text-[12.5px] font-medium text-[#476788]">
                  {isRtl ? 'مساعد جارة · الآن' : 'JARA Agent · now'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
