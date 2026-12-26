import type { Metadata } from 'next';

import { ArticlesList } from '@/components/sections/latest-writing';
import { getAllArticles } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Stories & notes',
  description:
    'Notes on product design, design systems, and clear thinking.',
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <>
      {/* Short bottom gap: the List/Grid switch belongs to this header */}
      <section className="hero-padding pb-10!">
        <div className="bigger-container flex flex-col gap-5">
          <h1 className="md:text-title text-4xl">Stories & notes</h1>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
            Notes on product design, design systems, and clear thinking.
          </p>
        </div>
      </section>

      <ArticlesList
        articles={articles}
        showPinIcon
        showViewToggle
        priority
        className="pt-0!"
      />
    </>
  );
}
