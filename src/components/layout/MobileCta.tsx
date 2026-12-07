'use client';

import { Phone } from 'lucide-react';
import { company } from '@/content/site';
import { openLeadDialog } from '@/components/forms/LeadDialog';

/**
 * Фиксированная панель действий для мобильной версии:
 * позвонить или получить расчёт — всегда под рукой.
 * На планшете и десктопе скрыта (md:hidden).
 */
export function MobileCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <a
        href={company.phoneHref}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-pine/40 text-[14px] font-bold uppercase tracking-[0.06em] text-pine"
        aria-label={`Позвонить: ${company.phone}`}
      >
        <Phone className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        Позвонить
      </a>
      <button
        type="button"
        onClick={() =>
          openLeadDialog({
            type: 'consult',
            title: 'Рассчитать стоимость дома',
            subtitle:
              'Оставьте имя и телефон — рассчитаем стоимость дома под Ваш участок и бюджет. Сметный расчёт и эскизный проект — бесплатно.',
            submitLabel: 'Получить расчёт',
          })
        }
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-pine text-[14px] font-bold uppercase tracking-[0.06em] text-white"
      >
        Рассчитать стоимость
      </button>
    </div>
  );
}
