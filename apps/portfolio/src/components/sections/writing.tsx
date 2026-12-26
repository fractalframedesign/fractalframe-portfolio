'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import StoryCard from '@/components/story-card';
import { Button } from '@/components/ui/button';
import type { ArticleFrontmatter } from '@/lib/types';

/**
 * Recent articles for the home page as a carousel, after Kendi's Inspiration row:
 * picture-on-top cards in one sideways row, the next card peeking at the edge.
 * Swipe or scroll to move; the round buttons step one card at a time.
 */
export default function Writing({
  articles,
}: {
  articles: ArticleFrontmatter[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // Turns each button off when the row is already at that end
  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: still ? 'auto' : 'smooth',
    });
  };

  if (articles.length === 0) return null;

  return (
    <section className="bigger-container space-y-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="md:text-section text-3xl">Stories</h2>
        <div className="flex gap-2">
          <Button
            variant="muted"
            size="icon"
            className="rounded-full"
            aria-label="Previous stories"
            disabled={!canPrev}
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="muted"
            size="icon"
            className="rounded-full"
            aria-label="Next stories"
            disabled={!canNext}
            onClick={() => step(1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
      <ul
        ref={trackRef}
        onScroll={update}
        // Cards snap to the left edge; 3½ show on wide screens (2½ on tablets), so the next one peeks in.
        // A scrolling row clips whatever sits outside it, so it gets inner room for the card shadows
        // (py-8, px-4) and pulls its edges back out (-mt-8, mb-0, -mx-4) so the layout does not move
        className="-mx-4 -mt-8 mb-0 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {articles.map((article) => (
          <li
            key={article.slug}
            className="shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-1.5rem)/2.5)] lg:basis-[calc((100%-2.25rem)/3.5)]"
          >
            <StoryCard article={article} />
          </li>
        ))}
      </ul>
      <Link href="/articles" className="link-underline text-foreground block w-fit">
        Read all stories
      </Link>
    </section>
  );
}
