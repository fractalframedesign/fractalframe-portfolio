import Image from 'next/image';

import { Card } from '@/components/ui/card';

const AboutHero = () => {
  return (
    <section className="hero-padding pb-12 md:pb-15 lg:pb-19">
      <div className="container">
        <h1 className="text-4xl md:text-title">About me</h1>
      </div>

      <div className="bigger-container hero-padding">
        <Card className="relative aspect-video overflow-hidden p-0">
          <Image
            src="/images/home/avatar.webp"
            alt="Person working on laptop"
            fill
            className="object-cover"
            priority
          />
        </Card>
      </div>

      <div className="container space-y-10">
        <h2 className="text-2xl">Story</h2>

        <div className="text-muted-foreground space-y-8 text-base leading-relaxed">
          <p>
            I&apos;ve been writing code for several years now, working across
            both frontend and backend. My focus is on creating products that
            balance clean design, solid architecture, and great user experience.
          </p>

          <p>
            I care about clarity, simplicity, and craftsmanship — not just in
            code, but in how things feel to use. I like tools that are
            lightweight and flexible, and I believe that the best products are
            the ones that stay out of the user&apos;s way.
          </p>

          <p>
            Hey — I&apos;m Kiran Pingle. For over two decades I&apos;ve been
            designing products that people actually want to use. I bridge the
            gap between design and engineering — equally at home in Figma and
            a codebase, and obsessed with the details that make the difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
