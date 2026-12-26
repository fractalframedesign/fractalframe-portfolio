import type { Metadata } from 'next';

import ProjectsList from '@/components/sections/projects-list';
import { getProductLevels } from '@/lib/access/cached-levels';
import { visibleProjects } from '@/lib/access/visible';
import { getPublishedProjects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Projects & experiments',
  description:
    'Selected work, open-source projects, and design experiments by Kiran Pingle.',
};

export default async function ProjectsPage() {
  const projects = visibleProjects(
    await getPublishedProjects(),
    await getProductLevels(),
  );

  return (
    <section className="hero-padding">
      <div className="container flex flex-col gap-5">
        <h1 className="text-4xl md:text-title">Projects & experiments</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          A selection of tools, products, and experiments I&apos;ve built over
          the years
        </p>
      </div>

      <ProjectsList projects={projects} />
    </section>
  );
}
