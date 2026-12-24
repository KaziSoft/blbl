import Image from 'next/image';
import Link from 'next/link';

type PromoBannerProps = {
  offer?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
  image?: string;
};

const PromoBanner = ({
  offer = 'Special offer',
  title = 'Power that stays with you',
  description = 'Lithium batteries for solar, IPS, e-rickshaw and industrial use. Ask us about current offers.',
  buttonText = 'Get the offer',
  href = '/request-quote',
  image = '/img/faq-battery.svg',
}: PromoBannerProps) => (
  <section aria-label="Promotion" className="bg-white px-4 py-8 sm:px-6 lg:px-8">
    <div className="relative mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-3xl bg-lime-500 px-6 py-10 text-slate-900 sm:px-10 md:grid-cols-[3fr_2fr] lg:px-16 lg:py-14">
      {/* Tilted squares, as on the product cards */}
      <div aria-hidden className="absolute -bottom-24 right-10 h-72 w-72 rotate-45 rounded-2xl bg-white/15" />
      <div aria-hidden className="absolute -top-28 right-56 h-56 w-56 rotate-45 rounded-2xl bg-white/15" />

      <div className="relative">
        <p className="text-sm font-semibold">Bangladesh Lithium Batteries Ltd. (BLBL)</p>
        <p className="mt-4 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-lime-800">
          {offer}
        </p>
        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-xl text-base sm:text-lg">{description}</p>

        {/* A white oval grows from the center on hover and focus */}
        <Link
          href={href}
          className="relative isolate mt-7 inline-block overflow-hidden rounded-lg bg-slate-900 px-7 py-3 font-semibold text-white outline-none transition-colors duration-300 before:absolute before:left-1/2 before:top-1/2 before:-z-10 before:h-[300%] before:w-[150%] before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-[50%] before:bg-white before:transition-transform before:duration-300 hover:text-lime-800 hover:before:scale-100 focus-visible:text-lime-800 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:before:scale-100 motion-reduce:transition-none motion-reduce:before:transition-none"
        >
          {buttonText}
        </Link>
      </div>

      <div className="relative mx-auto aspect-[4/5] w-full max-w-64">
        <Image src={image} alt="" fill unoptimized className="rounded-3xl object-contain" />
      </div>
    </div>
  </section>
);

export default PromoBanner;
