import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Option4HeroAndLifecycle } from './components/Option4HeroAndLifecycle';
import { Option4SplitWorkflows } from './components/Option4SplitWorkflows';
import { Option4StoriesAndFooter } from './components/Option4StoriesAndFooter';
import { Footer } from './components/Footer';
import { ActionModals } from './components/ActionModals';
import { SignupFlowPages } from './components/SignupFlowPages';
import { SignInPage } from './components/SignInPage';
import { EN_CONTENT, type Locale, type ModalKind } from './data/jaraContent';
import { AR_CONTENT } from './data/jaraArabic';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [modal, setModal] = useState<ModalKind>(null);

  const content = locale === 'ar' ? AR_CONTENT : EN_CONTENT;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  return (
    <MotionConfig reducedMotion="user">
      {modal?.type === 'signup' ? (
        <SignupFlowPages
          locale={locale}
          onChangeLocale={setLocale}
          source={modal.source}
          onClose={() => setModal(null)}
          onSwitchToLogin={() => setModal({ type: 'login' })}
          onContactEnterprise={() =>
            setModal({
              type: 'contact',
              subject: locale === 'ar' ? 'خطة المؤسسات · Enterprise' : 'Enterprise Plan',
            })
          }
        />
      ) : modal?.type === 'login' ? (
        <SignInPage
          locale={locale}
          onChangeLocale={setLocale}
          onClose={() => setModal(null)}
          onSwitchToSignup={() => setModal({ type: 'signup', source: 'Sign In Page' })}
        />
      ) : (
        <div
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
          className="min-h-screen overflow-x-clip flex flex-col bg-[#FFFFFF] text-[#0B3558] option4-theme"
        >
          <Navbar
            locale={locale}
            onChangeLocale={setLocale}
            content={content}
            onOpenModal={setModal}
          />

          <main className="flex-1">
            <Option4HeroAndLifecycle locale={locale} content={content} onOpenModal={setModal} />
            <Option4SplitWorkflows locale={locale} content={content} onOpenModal={setModal} />
            <Option4StoriesAndFooter locale={locale} content={content} onOpenModal={setModal} />
          </main>

          <Footer locale={locale} content={content} onOpenModal={setModal} />

          <ActionModals
            content={content}
            modal={modal}
            onClose={() => setModal(null)}
            onSwitchModal={setModal}
          />
        </div>
      )}
    </MotionConfig>
  );
}
