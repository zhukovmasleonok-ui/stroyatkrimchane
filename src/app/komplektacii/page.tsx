import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/layout/Reveal';
import { FinalCta } from '@/components/home/FinalCta';
import { CtaButton } from '@/components/forms/CtaButton';
import { configurations } from '@/content/site';

export const metadata = {
  title: 'Комплектации домов: Терра, Оптимум, Абсолют | Строят Крымчане',
  description:
    'Три комплекта готовности дома: «Терра» (черновая), «Оптимум» (предчистовая), «Абсолют» (под ключ). Что входит в каждую комплектацию: фундамент, каркас, инженерные системы, чистовые работы.',
};

export default function KomplektaciiPage() {
  return (
    <>
      <section className="pt-14 lg:pt-20" aria-label="Комплектации">
        <div className="container-x">
          <SectionHeading
            eyebrow="Комплектации"
            title={
              <>
                Три уровня готовности&nbsp;—{' '}
                <span className="italic text-oak">от фундамента до мебели</span>
              </>
            }
            text="Выберите, за какой этап вы платите: надёжная основа «Терры», подготовленное к отделке «Оптимум» или полностью готовый «Абсолют». Один и тот же проект имеет три цены — сравнивайте в каталоге проектов."
          />
        </div>
      </section>

      <section className="mt-12 pb-16 lg:pb-20" aria-label="Три комплекта">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-3">
            {configurations.map((c, i) => (
              <Reveal
                key={c.slug}
                delay={i * 90}
                as="article"
                className={
                  'flex flex-col rounded-sm border p-7 ' +
                  (i === 2
                    ? 'border-pine bg-[linear-gradient(165deg,#3c5a48_0%,#2a4a36_55%,#203829_100%)] text-[#f6f2eb]'
                    : i === 1
                      ? 'border-[#a9c6af] bg-[linear-gradient(90deg,#e8f1e9_0%,#c4d9c8_100%)]'
                      : 'border-line bg-[linear-gradient(180deg,#ffffff_0%,#f6f2eb_100%)]')
                }
              >
                <p
                  className={
                    'text-[12px] font-bold uppercase tracking-[0.2em] ' +
                    (i === 2 ? 'text-[#cbb894]' : 'text-oak')
                  }
                >
                  {c.n} · {c.name} («{c.stage}»)
                </p>
                <h2
                  className={
                    'mt-3 font-display text-[22px] font-semibold leading-snug ' +
                    (i === 2 ? 'text-[#f6f2eb]' : 'text-graphite')
                  }
                >
                  {c.tagline}
                </h2>
                <p
                  className={
                    'mt-3 flex-1 text-[14px] leading-relaxed ' +
                    (i === 2 ? 'text-white/85' : 'text-graphite-soft')
                  }
                >
                  {c.desc}
                </p>
                <ul className={'mt-5 space-y-2.5 border-t pt-5 ' + (i === 2 ? 'border-white/15' : 'border-line')}>
                  {c.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check
                        className={'mt-0.5 h-4 w-4 shrink-0 ' + (i === 2 ? 'text-[#cbb894]' : 'text-pine')}
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          'text-[13px] leading-relaxed ' +
                          (i === 2 ? 'text-white/85' : 'text-graphite/85')
                        }
                      >
                        {inc}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <CtaButton
                    variant={i === 2 ? 'outline-light' : 'outline'}
                    className="w-full"
                    payload={{
                      type: 'consult',
                      title: `Уточнить стоимость комплектации «${c.name}» («${c.stage}»)`,
                      submitLabel: 'Узнать условия',
                      message: `Интересует комплектация «${c.name}» («${c.stage}»)`,
                    }}
                  >
                    Узнать условия
                  </CtaButton>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Сравнительная таблица: состав работ одним взглядом */}
          <div className="mt-16" aria-label="Сравнение комплектаций">
            <h2 className="font-display text-[clamp(24px,3vw,34px)] font-medium text-graphite">
              Что входит в каждую комплектацию
            </h2>
            <p className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-graphite-soft">
              «Оптимум» включает всё из «Терры», «Абсолют» — всё из «Оптимума». Так видно, за что вы платите на каждом этапе готовности.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-graphite/15">
                    <th className="py-4 pr-4 text-[12px] font-bold uppercase tracking-[0.14em] text-graphite-soft">
                      Что входит
                    </th>
                    {[
                      { name: 'Терра', stage: 'черновая', accent: false },
                      { name: 'Оптимум', stage: 'предчистовая', accent: false },
                      { name: 'Абсолют', stage: 'под ключ', accent: true },
                    ].map((col) => (
                      <th key={col.name} className="px-4 py-4 text-center align-bottom">
                        <span
                          className={
                            'block font-display text-[18px] font-semibold ' +
                            (col.accent ? 'text-pine' : 'text-graphite')
                          }
                        >
                          {col.name}
                        </span>
                        <span className="mt-0.5 block text-[10.5px] font-medium uppercase tracking-[0.12em] text-graphite-soft">
                          {col.stage}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {([
                    ['Фундамент', true, true, true],
                    ['Несущая конструкция', true, true, true],
                    ['Утепление', true, true, true],
                    ['Кровля', true, true, true],
                    ['Окна и входная дверь', true, true, true],
                    ['Внешняя отделка', false, true, true],
                    ['Электрика', false, true, true],
                    ['Разводка водоснабжения', false, true, true],
                    ['Отопление', false, true, true],
                    ['Чистовая отделка', false, false, true],
                    ['Межкомнатные двери', false, false, true],
                    ['Сантехника', false, false, true],
                  ] as [string, boolean, boolean, boolean][]).map(([label, terra, optimum, absolut]) => (
                    <tr key={label} className="border-b border-line">
                      <th scope="row" className="py-3.5 pr-4 text-[14.5px] font-medium text-graphite">
                        {label}
                      </th>
                      {[terra, optimum, absolut].map((ok, i) => (
                        <td key={i} className="px-4 py-3.5 text-center">
                          {ok ? (
                            <Check
                              className="mx-auto h-5 w-5 text-pine"
                              strokeWidth={2.6}
                              aria-label="включено"
                            />
                          ) : (
                            <span className="text-graphite-soft/50" aria-label="не включено">
                              —
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-pine/30 bg-paper-2/60 p-6">
            <p className="max-w-[640px] text-[15px] leading-relaxed text-graphite">
              <span className="font-semibold text-graphite">Как выбрать?</span> Хотите
              сами управлять отделкой — «Терра». Хотите быстро переехать, но своими руками
              выбрать стиль — «Оптимум». Хотите просто заехать и жить — «Абсолют».
            </p>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-pine px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-pine-deep"
            >
              Смотреть каталог проектов с ценами
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
