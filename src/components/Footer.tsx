import { useState } from 'react';
import { Globe, MessageSquare, Minus, Plus, Share2 } from 'lucide-react';
import type { Locale, ModalKind, SiteContent } from '../data/jaraContent';
import { JaraOfficialLogo } from './Navbar';

interface FooterProps {
  locale: Locale;
  content: SiteContent;
  onOpenModal: (modal: ModalKind) => void;
}

export function Footer({ locale, content, onOpenModal }: FooterProps) {
  const isRtl = locale === 'ar';
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({ 0: true });

  const toggleSection = (idx: number) => {
    setOpenSections((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleLinkClick = (link: {
    label: string;
    target?: string;
    modalTitle?: string;
    contact?: boolean;
  }) => {
    if (link.contact) {
      onOpenModal({ type: 'contact', subject: link.label });
      return;
    }
    if (link.target) {
      const el = document.querySelector(link.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (link.target === '#pricing') {
        onOpenModal({ type: 'compare' });
        return;
      }
    }
    if (link.modalTitle) {
      onOpenModal({
        type: 'info',
        title: link.modalTitle,
        category: content.footer.infoCategory,
        body: [
          `${content.footer.infoBodyPrefix} ${link.label} ${content.footer.infoBodySuffix}`,
        ],
      });
    }
  };

  const socialIcons = [Globe, Share2, MessageSquare];

  const columns = isRtl
    ? [
        {
          heading: 'المنتج',
          links: [
            { label: 'خطوات متجرك', target: '#your-store-steps' },
            { label: 'المساعدون الآن', target: '#option4-ai' },
            { label: 'الأسعار', target: '#pricing' },
            { label: 'المتاجر', target: '#solutions' },
            { label: 'مساعدة التاجر', modalTitle: 'مساعدة التاجر ومركز الدعم' },
          ],
        },
        {
          heading: 'الشركة',
          links: [
            { label: 'قصتنا', modalTitle: 'قصتنا — جارة للتجارة الذكية في الخليج' },
            { label: 'تواصل معنا', contact: true },
            { label: 'دليل ربط تاب للمدفوعات', modalTitle: 'دليل إعداد Tap Payments' },
            { label: 'دليل استيراد WooCommerce', modalTitle: 'دليل استيراد منتجات WooCommerce' },
            { label: 'دليل Meta Pixel و CAPI', modalTitle: 'دليل ربط Meta Pixel و Conversion API' },
          ],
        },
        {
          heading: 'القانونية',
          links: [
            { label: 'سياسة الخصوصية', modalTitle: 'سياسة الخصوصية' },
            { label: 'سياسة خصوصية جارة كونكت', modalTitle: 'سياسة خصوصية جارة كونكت' },
            { label: 'شروط الخدمة', modalTitle: 'شروط الخدمة' },
          ],
        },
      ]
    : [
        {
          heading: 'Product',
          links: [
            { label: 'Your Store Steps', target: '#your-store-steps' },
            { label: 'Assistants Now', target: '#option4-ai' },
            { label: 'Pricing', target: '#pricing' },
            { label: 'Stores', target: '#solutions' },
            { label: 'Merchant Help', modalTitle: 'Merchant Help & Onboarding Support' },
          ],
        },
        {
          heading: 'Company',
          links: [
            { label: 'Our Story', modalTitle: 'Our Story — Built for GCC Commerce' },
            { label: 'Contact Us', contact: true },
            { label: 'Tap Setup Guide', modalTitle: 'Tap Payments Setup Guide' },
            { label: 'WooCommerce Import Guide', modalTitle: 'WooCommerce Store Import Guide' },
            { label: 'Meta Pixel & CAPI Guide', modalTitle: 'Meta Pixel & Conversion API Guide' },
          ],
        },
        {
          heading: 'Legal',
          links: [
            { label: 'Privacy Policy', modalTitle: 'Privacy Policy' },
            { label: 'JARA Connect Privacy Policy', modalTitle: 'JARA Connect Privacy Policy' },
            { label: 'Terms of Service', modalTitle: 'Terms of Service' },
          ],
        },
      ];

  return (
    <footer className="bg-[#081C3A] text-[#FFFFFF] pt-12 sm:pt-20 pb-10 sm:pb-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-14 border-b border-[#FFFFFF]/12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <a href="#home" className="inline-flex items-center mb-4">
                <JaraOfficialLogo locale={locale} variant="dark" className="h-8 sm:h-10 w-auto" />
              </a>
              <p className="text-xs sm:text-[13px] text-[#FFFFFF]/70 leading-relaxed max-w-xs mb-5">
                {isRtl
                  ? 'أسرع طريقة لبناء وتشغيل متجرك الإلكتروني في الخليج، مدعومة بالكامل بمساعدي ذكاء اصطناعي يعملون لأجلك.'
                  : 'The fastest way to build and run your online store in the GCC, fully powered by AI assistants working for you.'}
              </p>

              <div className="flex items-center gap-2.5">
                {socialIcons.map((Icon, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={content.footer.tagline}
                    onClick={() =>
                      onOpenModal({
                        type: 'contact',
                        subject: content.modals.contactDefaultTitle,
                      })
                    }
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF]/80 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Mobile Accordion Navigation (< sm) with + / - toggle */}
            <div className="sm:hidden divide-y divide-[#FFFFFF]/12 border-t border-b border-[#FFFFFF]/12">
              {columns.map((col, idx) => {
                const isOpen = !!openSections[idx];
                return (
                  <div key={col.heading}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSection(idx)}
                      className="w-full min-h-[50px] py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer"
                    >
                      <span className="calendly-display text-[13.5px] font-medium text-[#FFFFFF]">
                        {col.heading}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-md bg-[#FFFFFF]/8 text-[#FFFFFF]/85 flex items-center justify-center shrink-0"
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="pb-4 pt-0.5 space-y-1">
                          {col.links.map((link) => (
                            <li key={link.label}>
                              <button
                                type="button"
                                onClick={() => handleLinkClick(link)}
                                className="w-full py-2 text-[13px] text-[#FFFFFF]/75 hover:text-[#FFFFFF] transition-colors text-start cursor-pointer"
                              >
                                {link.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tablet & Desktop Multi-Column Links (sm+) */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-8">
              {columns.map((col) => (
                <div key={col.heading}>
                  <h4 className="calendly-display text-xs font-medium text-[#FFFFFF] mb-4">
                    {col.heading}
                  </h4>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(link)}
                          className="text-xs text-[#FFFFFF]/70 hover:text-[#FFFFFF] transition-colors text-start cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFFFFF]/55">
          <p>{isRtl ? '© 2026 جارة. جميع الحقوق محفوظة.' : '© 2026 JARA. All rights reserved.'}</p>
          <p>{isRtl ? 'مدعوم بالذكاء الاصطناعي ✦' : 'Powered by AI ✦'}</p>
        </div>
      </div>
    </footer>
  );
}
