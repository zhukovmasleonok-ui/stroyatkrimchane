import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/layout/Reveal';
import { company } from '@/content/site';
import { HeroVideo } from '@/components/home/HeroVideo';
import { CtaButton } from '@/components/forms/CtaButton';

/**
 * Первый экран по рекомендациям рекламации: крупное коммерческое
 * предложение в заголовке, читаемая строка с фактами (направления,
 * география, цена, сроки), понятные CTA. Слоган — имиджевая фраза.
 * Фоновое изображение затемнено умеренно, чтобы была видна архитектура.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white" aria-label="Главный экран">
      <div className="absolute inset-0">
        {/* Фоновое видео: статичный кадр плавно сменяется живым роликом */}
        <HeroVideo />
        {/* Мягкое затемнение: фото дома остаётся видимым, текст читается (AA) */}
        <div className="absolute inset-0 bg-gradient-to-t from-night/72 via-night/15 to-night/22" />
      </div>

      <div className="container-x relative flex min-h-[88svh] flex-col justify-end pb-16 pt-36 sm:min-h-[92svh] lg:pb-24">
        <div className="max-w-[960px]">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.24em] text-white/85">
              <span className="h-[1px] w-10 bg-white/60" aria-hidden="true" />
              {company.nameFull}
            </p>
            {/* Основное коммерческое предложение — крупным заголовком */}
            <h1 className="text-balance font-display text-[clamp(38px,6.4vw,80px)] font-medium leading-[1.03]">
              СИП-панельные, каркасные и модульные дома{' '}
              <span className="italic text-oak-soft">под ключ в Крыму</span>
            </h1>
          </Reveal>

          {/* Крупная коммерчески значимая строка: направления, регион, цена, сроки */}
          <Reveal delay={120}>
            <p className="mt-8 max-w-[820px] text-pretty text-[clamp(17px,2vw,22px)] leading-relaxed text-white/95">
              Работаем своими бригадами по всей территории Крыма и Севастополя. Модульные дома —{' '}
              <span className="font-semibold text-white">от 650 000 ₽</span> (15 м²), СИП-панельные и
              каркасные — <span className="font-semibold text-white">от 1 500 000 ₽</span> (30 м²).
              Возведение — до 20 дней, стоимость фиксируем в договоре.
            </p>
            {/* Пояснение разницы в цене — комплектации */}
            <p className="mt-4 max-w-[820px] text-pretty text-[15px] leading-relaxed text-white/80 sm:text-[15.5px]">
              Итоговая цена зависит от комплектации: «черновая» (надёжная основа дома), «предчистовая»
              (готово к отделке) и «под ключ» (можно заезжать сразу). Подробнее — в разделе{' '}
              <Link href="/komplektacii" className="font-semibold text-oak-soft underline underline-offset-4 hover:text-white">
                «Комплектации»
              </Link>
              .
            </p>
          </Reveal>

          {/* Два понятных целевых действия */}
          <Reveal delay={200} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CtaButton
              variant="ember"
              size="lg"
              payload={{
                type: 'consult',
                title: 'Рассчитать стоимость дома',
                subtitle:
                  'Оставьте имя и телефон — рассчитаем стоимость дома под Ваш участок и бюджет. Сметный расчёт и эскизный проект — бесплатно.',
                submitLabel: 'Получить расчёт',
              }}
              className="gap-3 px-8 text-[13px] uppercase tracking-[0.14em]"
            >
              Рассчитать стоимость дома
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </CtaButton>
            <Link
              href="/projects"
              className="group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-sm border border-white/40 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-oak-soft hover:bg-white/10"
            >
              Смотреть проекты и цены
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Фирменный слоган — имиджевая фраза */}
          <Reveal delay={300} className="mt-12">
            <p className="font-display text-[clamp(20px,2.6vw,30px)] italic text-oak-soft">
              «Кто строит дом&nbsp;— тот строит счастье»
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Краткая строка реальных фактов — спокойная, без бегущих строк:
   тонкие линии, serif-цифры, второстепенный текст.
 */
export function KeyFacts() {
  const items = [
    { price: 'от 650 000 ₽', area: '15 м²', name: 'модульный дом', term: 'до 20 дней' },
    { price: 'от 1 500 000 ₽', area: '30 м²', name: 'СИП-панельный дом', term: 'до 20 дней' },
    { price: 'от 1 500 000 ₽', area: '30 м²', name: 'каркасный дом по технологии «Префаб»', term: 'до 20 дней' },
  ];
  return (
    <section aria-label="Ключевые факты" className="border-b border-line">
      <div className="container-x grid grid-cols-1 sm:grid-cols-3">
        {items.map((it, i) => (
          <Reveal
            key={i}
            delay={i * 70}
            className="border-line px-2 py-8 sm:px-6 lg:py-11 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0 sm:border-l sm:first:border-l-0"
          >
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-display text-[clamp(23px,2.6vw,36px)] font-medium leading-tight text-graphite">
                {it.price}
              </span>
              <span className="text-[15px] font-semibold text-graphite/70">{it.area}</span>
            </p>
            <p className="mt-2 max-w-[280px] text-[13.5px] leading-snug text-graphite-soft">
              {it.name}
              {' · '}
              <span className="font-bold uppercase tracking-[0.08em] text-[12px]">{it.term}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
