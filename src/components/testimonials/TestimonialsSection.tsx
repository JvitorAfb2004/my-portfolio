import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState, type KeyboardEvent } from 'react';
import { translate, type Language } from '../../i18n';
import { GlassButton } from '../liquid-glass/glass-button';
import { GlassCard } from '../liquid-glass/glass-card';

const testimonialsData = [
  { rating: 5.0 },
  { rating: 4.8 },
  { rating: 5.0 },
  { rating: 5.0 },
  { rating: 5.0 },
];

const averageRating = testimonialsData.reduce((sum, item) => sum + item.rating, 0) / testimonialsData.length;

function Stars({
  rating,
  tone = 'brand',
  showValue = true,
}: {
  rating: number;
  tone?: 'brand' | 'light';
  showValue?: boolean;
}) {
  const filled = Math.round(rating);
  const starClass = tone === 'light' ? 'fill-[#E7E3DC] text-[#E7E3DC]' : 'fill-[#14213D] text-[#14213D]';
  const emptyClass = tone === 'light' ? 'text-[#E7E3DC]/25' : 'text-[#14213D]/15';
  const valueClass = tone === 'light' ? 'text-[#E7E3DC]/70' : 'text-[#14213D]/50';

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} className={`h-4 w-4 ${index < filled ? starClass : emptyClass}`} strokeWidth={1.5} />
        ))}
      </div>
      {showValue && <span className={`font-mono text-[12px] font-medium ${valueClass}`}>{rating.toFixed(1)}</span>}
    </div>
  );
}

type TestimonialsSectionProps = {
  language: Language;
};

export default function TestimonialsSection({ language }: TestimonialsSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const count = testimonialsData.length;
  const rating = testimonialsData[active].rating;
  const t = (key: string, values?: Record<string, string>) => translate(language, key, values);

  const go = (delta: number) => {
    setActive((current) => (current + delta + count) % count);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    }
  };

  const reveal = shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -15% 0px' },
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section className="relative overflow-clip border-y border-brand-border bg-brand-bg py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-8%] h-[360px] w-[360px] rounded-full bg-brand-accent/[0.06] blur-[110px]" />
        <div className="absolute bottom-[-160px] left-[-10%] h-[340px] w-[340px] rounded-full bg-brand-accent/[0.05] blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6">
        <motion.div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" {...reveal}>
          <div>
            <span className="font-mono text-[12px] font-medium uppercase tracking-[1.5px] text-[#14213D]/50">
              {t('testimonials.eyebrow')}
            </span>
            <h2 className="mt-4 max-w-[720px] font-display text-[40px] font-[800] leading-[1.02] tracking-[-0.04em] text-white sm:text-[54px] lg:text-[62px]">
              {t('testimonials.title')}
            </h2>
          </div>

          <GlassCard material="tinted" className="flex shrink-0 items-center gap-5 rounded-[28px] bg-[#14213D] px-6 py-5 text-[#FFFFFF]">
            <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.05em]">
              {averageRating.toFixed(2)}
            </span>
            <div className="flex flex-col gap-1.5">
              <Stars rating={averageRating} tone="light" showValue={false} />
              <span className="font-mono text-[11px] uppercase tracking-[1.2px] text-[#E7E3DC]/60">
                {t('testimonials.count')}
              </span>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          className="mt-10 rounded-[32px] border border-[#14213D]/10 bg-brand-surface p-4 shadow-[0_24px_70px_rgba(20,33,61,0.08)] sm:mt-14 sm:p-10 lg:p-14"
          {...reveal}
        >
          <div
            role="region"
            aria-label={t('testimonials.title')}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-12"
              >
                <div className="relative min-h-[230px] sm:min-h-[260px] lg:min-h-[280px]">
                  <Quote aria-hidden="true" className="pointer-events-none absolute -top-4 -left-2 h-24 w-24 text-[#14213D]/[0.07] sm:h-32 sm:w-32" strokeWidth={1.2} />
                  <div className="relative">
                    <Stars rating={rating} />
                    <blockquote className="mt-5 font-display text-[21px] font-[500] leading-[1.35] tracking-[-0.025em] text-white sm:text-[28px] lg:text-[30px]">
                      “{translate(language, `testimonials.${active}.text`)}”
                    </blockquote>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-[#14213D]/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[1.3px] text-[#14213D]/40">
                      {t('testimonials.projectLabel')}
                    </span>
                    <p className="mt-2 font-display text-[18px] font-bold leading-[1.3] tracking-[-0.02em] text-white">
                      {translate(language, `testimonials.${active}.project`)}
                    </p>
                  </div>
                  <span className="font-mono text-[13px] font-medium tracking-[1px] text-[#14213D]/45 tabular-nums">
                    {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#14213D]/10 pt-6 sm:gap-4">
            <div className="flex items-center gap-1 sm:gap-2" role="group" aria-label={t('testimonials.title')}>
              {testimonialsData.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={t('testimonials.goTo', { number: String(index + 1).padStart(2, '0') })}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => setActive(index)}
                  className={`h-8 w-8 shrink-0 rounded-full font-mono text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:h-10 sm:w-10 sm:text-[12px] ${
                    index === active
                      ? 'bg-[#14213D] text-[#FFFFFF]'
                      : 'border border-[#14213D]/15 text-[#14213D]/55 hover:border-[#14213D]/35 hover:text-[#14213D]'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <GlassButton
                material="tinted"
                size="md"
                pull={false}
                aria-label={t('testimonials.prev')}
                onClick={() => go(-1)}
                className="testimonial-nav-btn bg-[#14213D] text-[#FFFFFF]"
              >
                <ArrowLeft aria-hidden="true" />
              </GlassButton>
              <GlassButton
                material="tinted"
                size="md"
                pull={false}
                aria-label={t('testimonials.next')}
                onClick={() => go(1)}
                className="testimonial-nav-btn bg-[#14213D] text-[#FFFFFF]"
              >
                <ArrowRight aria-hidden="true" />
              </GlassButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
