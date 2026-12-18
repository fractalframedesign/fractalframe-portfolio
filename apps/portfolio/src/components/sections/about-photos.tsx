import Image from 'next/image';

import { ABOUT_PHOTOS } from '@/lib/constants';
import { cn } from '@/lib/utils';

/**
 * Three photos as a bento, after Kendi's About page: one tall photo on the
 * left, two stacked on the right, 10px gaps and shared edges.
 * On phones the tall photo runs full width and the other two sit side by side.
 */
export default function AboutPhotos() {
  return (
    <section className="bigger-container pb-12 md:pb-15 lg:pb-19">
      <ul className="grid grid-cols-2 gap-2.5 md:aspect-[24/11] md:grid-rows-2">
        {ABOUT_PHOTOS.map(({ image }, index) => (
          <li
            key={image.src}
            className={cn(
              'bg-muted rounded-card relative overflow-hidden',
              index === 0
                ? 'col-span-2 aspect-4/3 md:col-span-1 md:row-span-2 md:aspect-auto'
                : 'aspect-square md:aspect-auto',
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1232px) 600px, (min-width: 768px) 50vw, 100vw"
              className={cn('object-cover', image.position)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
