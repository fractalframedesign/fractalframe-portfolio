'use client';

import { LayoutGrid, List } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

import StoryCard from '@/components/story-card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ArticleFrontmatter } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ArticlesListProps {
  articles: ArticleFrontmatter[];
  showHeader?: boolean;
  showPinIcon?: boolean;
  showReadAllLink?: boolean;
  headerTitle?: string;
  className?: string;
  containerSize?: 'standard' | 'wide';
  /** Load the first row's pictures first (when the list opens the page) */
  priority?: boolean;
  /** Shows a Grid | List switch above the stories; the list view comes first */
  showViewToggle?: boolean;
}

type View = 'grid' | 'list';

const rowVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const rowItemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const },
  },
};

export function ArticlesList({
  articles,
  showHeader = false,
  showPinIcon = false,
  showReadAllLink = true,
  headerTitle = 'Latest stories',
  className,
  containerSize = 'wide',
  priority = false,
  showViewToggle = false,
}: ArticlesListProps) {
  const [view, setView] = useState<View>(showViewToggle ? 'list' : 'grid');
  const list = view === 'list';

  return (
    <section
      className={cn(
        'section-padding space-y-10',
        containerSize === 'standard' ? 'container' : 'bigger-container',
        className,
      )}
    >
      {showHeader && (
        <motion.div
          className="flex items-end justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-3xl md:text-section">{headerTitle}</h2>
          {showReadAllLink && (
            <Link href="/articles" className="link-underline text-base leading-none">
              Read all
            </Link>
          )}
        </motion.div>
      )}

      {showViewToggle && (
        <ToggleGroup
          type="single"
          variant="outline"
          value={view}
          // Clicking the chosen view again would clear it, so keep the current one
          onValueChange={(next) => next && setView(next as View)}
          aria-label="Show stories as"
        >
          <ToggleGroupItem value="list" aria-label="List" className="max-md:size-11">
            <List className="size-4 max-md:size-5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="grid" aria-label="Grid" className="max-md:size-11">
            <LayoutGrid className="size-4 max-md:size-5" />
          </ToggleGroupItem>
        </ToggleGroup>
      )}

      <motion.ul
        // A new key replays the fade-in when the view changes
        key={view}
        className={cn(
          'grid gap-3',
          // List: the page width split in half, two story rows side by side
          list ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3',
        )}
        variants={rowVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {articles.map((article, index) => (
          <motion.li key={article.slug} variants={rowItemVariants}>
            <StoryCard
              article={article}
              variant={list ? 'row' : 'card'}
              // Without a section heading the stories sit straight under the page's h1
              headingLevel={showHeader ? 'h3' : 'h2'}
              showPin={showPinIcon}
              priority={priority && index < 3}
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
