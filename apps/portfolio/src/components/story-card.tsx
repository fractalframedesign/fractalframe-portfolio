import { Pin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Card } from '@/components/ui/card';
import type { ArticleFrontmatter } from '@/lib/types';
import { cn } from '@/lib/utils';

type StoryCardProps = {
  article: ArticleFrontmatter;
  /**
   * card: picture across the top, then date, title and summary (grid view).
   * row: square picture on the left, text on the right (list view).
   */
  variant?: 'card' | 'row';
  /** Pin icon before the date of a pinned story */
  showPin?: boolean;
  /** Loads the picture first, for a card at the top of the page */
  priority?: boolean;
  /** h2 when the list sits straight under the page title, h3 under a section heading */
  headingLevel?: 'h2' | 'h3';
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

/**
 * One story as a card, after Kendi's blog cards: no lines or shadows,
 * the whole card is the link.
 * Type: date 14px, title 18px semibold, summary 16px.
 */
export default function StoryCard({
  article,
  variant = 'card',
  showPin = false,
  priority = false,
  headingLevel: Heading = 'h3',
}: StoryCardProps) {
  const row = variant === 'row';

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group rounded-card focus-visible:ring-ring focus-visible:ring-offset-background block h-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <Card
        className={cn(
          'h-full gap-0 overflow-hidden border-0 py-0 group-hover:shadow-elevation-2',
          // Row: 10px inset, so the picture's 10px corners sit concentric with the card's 20px
          row && 'flex-row items-center gap-4 p-2.5 sm:gap-7',
        )}
      >
        {article.image && (
          <span
            data-thumbnail
            className={cn(
              'bg-muted relative block shrink-0 overflow-hidden',
              row
                ? // Hover: the framed picture grows from its centre by the 10px inset on each side,
                  // so it meets the card's top, bottom and left edges (96→116px, 180→200px)
                  'ease-out-quint size-24 rounded-xl transition-transform duration-600 group-hover:scale-[1.2083] motion-reduce:transition-none sm:size-45 sm:group-hover:scale-[1.1111]'
                : 'aspect-video w-full',
            )}
          >
            <Image
              src={article.image}
              alt=""
              fill
              priority={priority}
              sizes={
                row
                  ? '(min-width: 640px) 180px, 96px'
                  : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'
              }
              className={cn(
                'ease-out-quint object-cover transition-transform duration-600 motion-reduce:transition-none',
                !row && 'group-hover:scale-105',
              )}
            />
          </span>
        )}
        <span
          className={cn(
            'flex min-w-0 flex-col gap-2.5',
            row ? 'flex-1 pr-3 sm:pr-8' : 'p-5',
            row && !article.image && 'py-3 pl-3 sm:pl-8',
          )}
        >
          <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
            {showPin && article.pinned && (
              <Pin aria-label="Pinned" className="size-3.5 shrink-0" />
            )}
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </span>
          <Heading className="line-clamp-2 text-lg leading-tight text-balance">
            {article.title}
          </Heading>
          {/* Phones show only date and title beside the small picture */}
          <p
            className={cn(
              'text-muted-foreground line-clamp-2 text-base leading-snug',
              row && 'max-sm:hidden',
            )}
          >
            {article.description}
          </p>
        </span>
      </Card>
    </Link>
  );
}
