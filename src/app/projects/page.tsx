import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { CatalogClient } from '@/components/projects/CatalogClient';
import { FinalCta } from '@/components/home/FinalCta';
import { pagesMeta } from '@/content/site';
import { realProjects } from '@/content/projects';
import { asset } from '@/lib/paths';

export const metadata = {
  title: pagesMeta.projects.title,
  description: pagesMeta.projects.description,
};

const fmt = new Intl.NumberFormat('ru-RU');

export default function ProjectsPage() {
  // Популярные модели — отдельным блоком для быстрого входа (индекс, а не прайс)
  const popular = realProjects.slice(0, 3);

  return (
    <>
      <section className="pt-14 lg:pt-20" aria-label="Каталог проектов">
        <div className="container-x">
          <SectionHeading
            eyebrow="Каталог"
            title={
              <>
                Каталог проектов домов <span className="italic text-oak">с ценами</span>
              </>
            }
            text="27 реальных моделей: площади, количество спален, состав помещений и три уровня цен — от «черновой» до «под ключ». Отфильтруйте по типу дома, площади, назначению и бюджету."
          />
          <CatalogClient />

          {/* Популярные проекты — отдельным блоком */}
          <div className="mt-20 border-t border-line pt-12">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-graphite-soft">
              Популярные проекты
            </p>
            <h2 className="mt-3 font-display text-[clamp(24px,3vw,34px)] font-medium text-graphite">
              С чего чаще всего начинают
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group flex items-center gap-4 rounded-sm border border-line bg-paper-2/40 p-3 transition-colors hover:border-pine"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-sm bg-paper-2">
                    <Image
                      src={p.images[0] || asset('/images/project-sip.jpg')}
                      alt={p.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[18px] font-medium text-graphite">{p.name}</p>
                    <p className="mt-1 text-[13px] text-graphite-soft">
                      {p.area} м² · от {fmt.format(p.minPrice)} ₽
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-pine">
                      Смета по проекту
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="mt-20 lg:mt-28">
        <FinalCta />
      </div>
    </>
  );
}
