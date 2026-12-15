import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import type { Locale, ModalKind, SiteContent } from '../data/jaraContent';

interface NavbarProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  content: SiteContent;
  onOpenModal: (modal: ModalKind) => void;
}

export function JaraOfficialLogo({
  locale,
  variant = 'light',
  className = 'h-8 sm:h-9 w-auto',
}: {
  locale: Locale;
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const src =
    variant === 'dark'
      ? '/assets/aistudio/jara_logo_dark_transparent.png'
      : '/assets/aistudio/jara_logo_light_transparent.png';

  return (
    <img
      src={src}
      alt={locale === 'ar' ? 'شعار جارة' : 'JARA Logo'}
      referrerPolicy="no-referrer"
      className={`${className} object-contain`}
    />
  );
}

export function Navbar({
  locale,
  onChangeLocale,
  content,
  onOpenModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#contact') {
      onOpenModal({ type: 'contact', subject: content.modals.contactDefaultTitle });
      return;
    }
    if (href === '#story') {
      onOpenModal({
        type: 'info',
        title:
          locale === 'ar'
            ? 'قصتنا — جارة للتجارة الذكية في الخليج'
            : 'Our Story — Built for GCC Commerce',
        category: locale === 'ar' ? 'عن جارة' : 'About JARA',
        body: [
          locale === 'ar'
            ? 'انطلقت جارة لتمكين تجّار البحرين والخليج من تحويل حسابات التواصل الاجتماعي إلى متاجر إلكترونية متكاملة في دقائق.'
            : 'Founded in the GCC, JARA empowers merchants to turn Instagram brands into AI-powered storefronts with local payments and courier automation.',
          locale === 'ar'
            ? 'تعمل منصة جارة مع بوابات الدفع المحلية وخدمات التوصيل الخليجية بدون عمولة على المبيعات.'
            : 'Built from day one for Arabic + English storefronts, GCC currencies, and zero sales commissions.',
        ],
      });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (href === '#pricing') {
      onOpenModal({ type: 'compare' });
    }
  };

  const selectLanguage = (next: Locale) => {
    onChangeLocale(next);
    setLangMenuOpen(false);
    setMobileOpen(false);
  };

  const navLinks =
    locale === 'ar'
      ? [
          { label: 'الرئيسية', href: '#home' },
          { label: 'مساعدو الذكاء', href: '#option4-ai' },
          { label: 'الأسعار', href: '#pricing' },
          { label: 'قصتنا', href: '#story' },
          { label: 'تواصل معنا', href: '#contact' },
        ]
      : [
          { label: 'Home', href: '#home' },
          { label: 'AI Assistants', href: '#option4-ai' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Our Story', href: '#story' },
          { label: 'Contact', href: '#contact' },
        ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 lg:px-8 relative">
        <div className="min-h-[62px] sm:min-h-[70px] py-1.5 sm:py-2 flex items-center justify-between gap-2.5 sm:gap-3 lg:gap-6">
          {/* Left: Official Transparent JARA Logo */}
          <a
            href="#home"
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
          >
            <JaraOfficialLogo locale={locale} variant="light" className="h-8 sm:h-10 w-auto" />
          </a>

          {/* Center: Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden min-[940px]:flex items-center gap-5 lg:gap-7 text-[14px] font-medium text-[#0B3558]"
          >
            {navLinks.map((item) => (
              <button
                key={item.href + item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 text-[#0B3558] hover:text-[#006BFF] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right: Language Dropdown + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-medium text-[#1E1B4B] bg-[#FFFFFF]/85 hover:bg-[#FFFFFF] border border-[#1E1B4B]/15 rounded-lg px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm min-h-[40px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Globe className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>{content.nav.languageLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#1E1B4B]/60 transition-transform duration-150 shrink-0 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Language"
                  className={`absolute top-full mt-2 w-40 bg-[#FFFFFF] border border-[#1E1B4B]/12 rounded-xl shadow-lg py-1.5 z-50 ${
                    locale === 'ar' ? 'left-0' : 'right-0'
                  }`}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={locale === 'en'}
                    onClick={() => selectLanguage('en')}
                    className={`w-full px-4 py-2.5 text-sm font-medium flex items-center justify-between hover:bg-[#F8FAFC] cursor-pointer ${
                      locale === 'en' ? 'text-[#3B82F6] font-semibold' : 'text-[#1E1B4B]'
                    }`}
                  >
                    <span>{content.nav.englishOption}</span>
                    {locale === 'en' && <Check className="w-4 h-4 text-[#3B82F6]" />}
                  </button>
                  <button
                    type="button"
                    role="option"
                    aria-selected={locale === 'ar'}
                    onClick={() => selectLanguage('ar')}
                    className={`w-full px-4 py-2.5 text-sm font-medium flex items-center justify-between hover:bg-[#F8FAFC] cursor-pointer ${
                      locale === 'ar' ? 'text-[#3B82F6] font-semibold' : 'text-[#1E1B4B]'
                    }`}
                  >
                    <span>{content.nav.arabicOption}</span>
                    {locale === 'ar' && <Check className="w-4 h-4 text-[#3B82F6]" />}
                  </button>
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    type: 'signup',
                    plan: content.pricing.plans[0].name,
                    source: 'Header CTA',
                  })
                }
                className="font-medium bg-[#0B1A2B] hover:bg-[#006BFF] text-[#FFFFFF] rounded-lg px-4 py-2 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                {locale === 'ar' ? 'ابدأ الآن' : 'Get started'}
              </button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="min-[940px]:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFFFFF]/90 border border-[#1E1B4B]/15 text-[#1E1B4B] hover:bg-[#F8FAFC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="min-[940px]:hidden pointer-events-auto mt-2 mb-3 bg-[#FFFFFF] border border-[#1E1B4B]/10 rounded-xl shadow-xl px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-1 pb-3 border-b border-[#1E1B4B]/10">
              {navLinks.map((item) => (
                <button
                  key={item.href + item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-start min-h-[44px] px-3 py-2.5 text-sm font-medium text-[#1E1B4B]/80 hover:bg-[#F8FAFC] hover:text-[#1E1B4B] rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex sm:hidden items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({
                    type: 'signup',
                    plan: content.pricing.plans[0].name,
                    source: 'Mobile Menu',
                  });
                }}
                className="flex-1 min-h-[44px] py-2.5 px-4 text-sm font-semibold text-[#FFFFFF] bg-[#0B1A2B] rounded-md hover:bg-[#006BFF]"
              >
                {locale === 'ar' ? 'ابدأ الآن' : 'Get started'}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
