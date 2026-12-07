'use client';

import { openLeadDialog } from './LeadDialog';
import { cn } from '@/lib/utils';

export type CtaPayload = {
  type?: 'consult' | 'callback' | 'quiz' | 'tour' | 'contact' | 'mortgage';
  title?: string;
  subtitle?: string;
  message?: string;
  submitLabel?: string;
};

/**
 * Кнопка-CTA в новой стилистике.
 * variant:
 *  - 'ink'    — глубокий зелёный (основное конверсионное действие)
 *  - 'ember'  — тот же зелёный акцент для ключевых действий
 *  - 'outline'— контурная на светлой поверхности
 *  - 'outline-light' — контурная на тёмной поверхности
 */
export function CtaButton({
  children,
  payload,
  variant = 'ink',
  className,
  size = 'md',
}: {
  children: React.ReactNode;
  payload?: CtaPayload;
  variant?: 'ink' | 'ember' | 'outline' | 'outline-light';
  className?: string;
  size?: 'md' | 'lg';
}) {
  return (
    <button
      type="button"
      onClick={() => openLeadDialog(payload)}
      className={cn(
        'inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300',
        size === 'lg' && 'min-h-[56px] px-8 py-4 text-base',
        variant === 'ink' && 'bg-pine text-white hover:bg-pine-deep',
        variant === 'ember' && 'bg-ember text-white hover:bg-pine-deep',
        variant === 'outline' && 'border border-graphite/30 text-graphite hover:border-pine hover:bg-pine hover:text-white',
        variant === 'outline-light' &&
          'border border-white/40 text-white hover:border-oak-soft hover:bg-white/10',
        className
      )}
    >
      {children}
    </button>
  );
}
