import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import { Principles } from '@/components/sections/principles';
import { WhatIDo } from '@/components/sections/what-i-do';
import Writing from '@/components/sections/writing';
import { getAllArticles } from '@/lib/articles';
import { HOME_ARTICLE_SLUGS } from '@/lib/constants';

export default async function Home() {
  const allArticles = await getAllArticles();
  const articles = HOME_ARTICLE_SLUGS.flatMap((slug) => {
    const article = allArticles.find((item) => item.slug === slug);
    return article ? [article] : [];
  });

  return (
    <div className="relative">
      <Hero />
      <WhatIDo />
      <section className="section-padding container">
        <div className="mx-auto max-w-2xl">
          <Principles sectionTitle />
        </div>
      </section>
      <div className="section-padding">
        <Experience />
      </div>
      <div className="section-padding">
        <Writing articles={articles} />
      </div>
    </div>
  );
}
