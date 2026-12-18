'use client';

const Footer = () => {
  return (
    <footer className="border-border/60 mt-12 border-t pt-8 pb-28 sm:pb-6 md:pt-12 md:pb-8">
      <div className="@container w-full px-4 sm:px-5">
        {/* Sized to the footer's width (19.3cqw), so the name runs edge to edge at every screen size.
            opsz 32 is Inter Display, the cut drawn for large sizes.
            The gradient only paints inside this box, so the padding keeps every letter inside it:
            px for the e (tight tracking pushes it past the text's end), pt for the i dots, pb for the g */}
        <p
          aria-hidden="true"
          className="font-display font-extrabold tracking-tighter [font-variation-settings:'opsz'_32] bg-linear-to-b from-foreground/20 via-foreground/10 to-foreground/0 mx-auto w-fit bg-clip-text pr-[0.14em] pl-[0.06em] text-[19.3cqw] pt-[0.12em] pb-[0.3em] leading-[0.8] whitespace-nowrap text-transparent"
        >
          kiran pingle
        </p>
      </div>
    </footer>
  );
};

export default Footer;
