import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type FocusEvent as ReactFocusEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { translate, type Language } from '../../i18n';
import { GlassButton } from '../liquid-glass/glass-button';
import { GlassTabs } from '../liquid-glass/glass-tabs';

export type SectionId = 'servicos' | 'projetos' | 'metodo' | 'contato';

const sectionIds: SectionId[] = ['servicos', 'projetos', 'metodo', 'contato'];

const languageOptions: Array<{ code: Language; label: string }> = [
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt-PT', label: 'Português (Portugal)' },
];

function LanguageFlag({ language }: { language: Language }) {
  const commonProps = { viewBox: '0 0 36 24', className: 'h-4 w-6 shrink-0 rounded-[2px]', 'aria-hidden': true as const };

  if (language === 'pt-BR') return (
    <svg {...commonProps}>
      <rect width="36" height="24" fill="#009739" />
      <path d="M18 3 32 12 18 21 4 12Z" fill="#FFDF00" />
      <circle cx="18" cy="12" r="5.2" fill="#002776" />
      <path d="M13 10.8c3.3-.8 6.6-.2 9.6 1.5" fill="none" stroke="#fff" strokeWidth=".8" />
    </svg>
  );

  if (language === 'en') return (
    <svg {...commonProps}>
      <rect width="36" height="24" fill="#012169" />
      <path d="m0 0 36 24M36 0 0 24" stroke="#fff" strokeWidth="5" />
      <path d="m0 0 36 24M36 0 0 24" stroke="#C8102E" strokeWidth="2" />
      <path d="M18 0v24M0 12h36" stroke="#fff" strokeWidth="8" />
      <path d="M18 0v24M0 12h36" stroke="#C8102E" strokeWidth="4" />
    </svg>
  );

  if (language === 'es') return (
    <svg {...commonProps}>
      <rect width="36" height="24" fill="#AA151B" />
      <path d="M0 6h36v12H0z" fill="#F1BF00" />
    </svg>
  );

  return (
    <svg {...commonProps}>
      <rect width="14" height="24" fill="#046A38" />
      <rect x="14" width="22" height="24" fill="#DA291C" />
      <circle cx="14" cy="12" r="4.2" fill="#FFCD00" />
      <circle cx="14" cy="12" r="2.6" fill="#fff" />
      <path d="M11.8 10.5h4.4v2.1a2.2 2.2 0 0 1-4.4 0z" fill="#DA291C" />
    </svg>
  );
}

type PortfolioHeaderProps = {
  activeSection: SectionId;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (section: SectionId) => void;
};

export default function PortfolioHeader({
  activeSection,
  language,
  onLanguageChange,
  onNavigate,
}: PortfolioHeaderProps) {
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isAttention, setIsAttention] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);
  const t = (key: string) => translate(language, key);

  useEffect(() => {
    const handleScroll = () => {
      const position = Math.round(window.scrollY);
      if (position === lastScrollYRef.current) return;
      lastScrollYRef.current = position;
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollTimerRef.current = null;
      }, 320);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showLanguageMenu) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) setShowLanguageMenu(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setShowLanguageMenu(false);
      languageTriggerRef.current?.focus();
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [showLanguageMenu]);

  const navOptions = sectionIds.map((id) => ({
    value: id,
    label: t(
      id === 'servicos' ? 'nav.services'
        : id === 'projetos' ? 'nav.projects'
          : id === 'metodo' ? 'nav.method'
            : 'nav.contact',
    ),
  }));

  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'touch') setIsAttention(true);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'touch') setIsAttention(false);
  };

  const handleFocus = (event: ReactFocusEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.matches?.(':focus-visible')) setIsAttention(true);
  };

  const handleBlur = (event: ReactFocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsAttention(false);
  };

  return (
    <>
      <header
        data-scrolling={isScrolling && !isAttention ? 'true' : 'false'}
        data-attention={isAttention ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="portfolio-header sticky top-0 z-[60] h-20 w-full"
      >
        <div className="portfolio-header-bar w-full">
          <div className="portfolio-header-inner relative mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-1 px-2 min-[360px]:px-3 sm:gap-3 sm:px-6">
        <div className="flex items-center gap-1 font-display font-bold text-2xl tracking-tight text-white">
          JVITOR
          <span className="mt-1 ml-1 hidden font-mono text-[13px] font-normal tracking-[1.3px] text-white/50 uppercase sm:inline">
            DEV
          </span>
        </div>

        <nav aria-label={t('aria.sectionNav')} className="hidden lg:block">
          <GlassTabs
            aria-label={t('aria.sectionNav')}
            size="lg"
            value={activeSection}
            onValueChange={onNavigate}
            options={navOptions}
            highlightClassName="bg-[#FFFFFF]"
            className="glass-tabs-tint"
          />
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative" ref={languageMenuRef}>
            <button
              ref={languageTriggerRef}
              type="button"
              aria-label={`${t('aria.language')}: ${languageOptions.find((option) => option.code === language)?.label}`}
              aria-expanded={showLanguageMenu}
              aria-controls="language-menu"
              onClick={() => setShowLanguageMenu((open) => !open)}
              className="inline-flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-black/70 px-2 text-[11px] text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent min-[360px]:px-2.5 md:gap-2 md:px-3 md:text-[13px]"
            >
              <LanguageFlag language={language} />
              <span>{language}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showLanguageMenu ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <AnimatePresence>
              {showLanguageMenu && (
                <motion.div
                  id="language-menu"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute top-full right-0 z-50 mt-2 min-w-52 overflow-hidden rounded-2xl border border-black/10 bg-white p-1.5 text-black shadow-xl"
                  role="group"
                  aria-label={t('aria.language')}
                >
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      aria-pressed={language === option.code}
                      onClick={() => {
                        onLanguageChange(option.code);
                        setShowLanguageMenu(false);
                        languageTriggerRef.current?.focus();
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${language === option.code ? 'bg-black/[0.06] font-semibold' : 'hover:bg-black/[0.04]'}`}
                    >
                      <LanguageFlag language={option.code} />
                      <span className="flex-1">{option.label}</span>
                      {language === option.code && <span aria-hidden="true" className="text-brand-gray">✓</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <GlassButton
            asChild
            material="tinted"
            size="md"
            pull={false}
            className="portfolio-header-cta bg-[#14213D] font-mono tracking-[0.65px] text-[#FFFFFF]"
          >
            <a href="#contato" onClick={(event) => { event.preventDefault(); onNavigate('contato'); }}>
              {t('nav.cta')}
            </a>
          </GlassButton>
          </div>
        </div>
        </div>
      </header>
      {createPortal(
        <div
          aria-hidden="true"
          data-visible={isAttention ? 'true' : 'false'}
          className="portfolio-header-overlay bg-[#14213D]/35"
        />,
        document.body,
      )}
    </>
  );
}
