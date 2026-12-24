import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'E-Rickshaw & EV Batteries | Bangladesh Lithium Batteries Ltd.',
  description: 'Lithium battery packs from BLBL for e-rickshaws and electric vehicles.',
};

// Hero Section Component matching your shared application layout design
function HeroSection({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative h-[40vh] min-h-65 w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/page-hero.jpeg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl tracking-tight font-bold text-gray-50 sm:text-3xl md:text-5xl mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </div>
  );
}

// Placeholder data: add one block per model.
const MODELS = [
  {
    slug: 'ev-model-1',
    category: 'E-Rickshaw & EV',
    model: 'EV Model 1',
    price: '৳ 00,000',
    image: '/img/product-01.webp',
    specs: [
      { label: 'Voltage', value: 'To be added' },
      { label: 'Capacity', value: 'To be added' },
      { label: 'Warranty', value: 'To be added' },
    ],
  },
  {
    slug: 'ev-model-2',
    category: 'E-Rickshaw & EV',
    model: 'EV Model 2',
    price: '৳ 00,000',
    image: '/img/product-02.png',
    specs: [
      { label: 'Voltage', value: 'To be added' },
      { label: 'Capacity', value: 'To be added' },
      { label: 'Warranty', value: 'To be added' },
    ],
  },
  {
    slug: 'ev-model-3',
    category: 'E-Rickshaw & EV',
    model: 'EV Model 3',
    price: '৳ 00,000',
    image: '/img/product-03.webp',
    specs: [
      { label: 'Voltage', value: 'To be added' },
      { label: 'Capacity', value: 'To be added' },
      { label: 'Warranty', value: 'To be added' },
    ],
  },
];

const CHECKLIST = [
  { title: 'Voltage', text: 'Match the battery to the voltage of the motor and controller.' },
  { title: 'Capacity', text: 'A higher Ah rating generally gives more range, with more cost and weight.' },
  { title: 'Size', text: 'Measure the battery compartment before ordering.' },
  { title: 'Charger', text: 'Use a charger made for the battery chemistry and voltage.' },
];

export default function EvBatteriesPage() {
  return (
    <main className="bg-white text-slate-600">
      <HeroSection
        title="E-Rickshaw & EV Batteries"
        description="Lithium battery packs for two and three-wheelers."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">Our EV models</h2>

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MODELS.map((product) => (
          <li key={product.slug} className="mx-auto w-full max-w-xs">
            <article className="group relative h-full overflow-hidden rounded-lg bg-lime-500 shadow-lg">
              {/* Tilted squares behind the product */}
              <svg
                aria-hidden
                viewBox="0 0 375 283"
                fill="white"
                className="absolute bottom-0 left-0 mb-8 scale-150 opacity-10 transition-transform group-hover:scale-[1.65] motion-reduce:transition-none"
              >
                <rect x="159.52" y="175" width="152" height="152" rx="8" transform="rotate(-45 159.52 175)" />
                <rect y="107.48" width="152" height="152" rx="8" transform="rotate(-45 0 107.48)" />
              </svg>

              <div className="relative flex items-center justify-center px-10 pt-10 transition-transform group-hover:scale-110 motion-reduce:transition-none">
                {/* Soft shadow under the product */}
                <div
                  aria-hidden
                  className="absolute bottom-0 left-0 -mb-24 ml-3 h-48 w-48 opacity-20"
                  style={{
                    background: 'radial-gradient(black, transparent 60%)',
                    transform: 'rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)',
                  }}
                />
                <div className="relative h-40 w-40">
                  <Image
                    src={product.image}
                    alt={`${product.model} lithium battery`}
                    fill
                    loading="eager"
                    sizes="160px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="relative mt-6 px-6 pb-6 text-slate-900">
                <span className="-mb-1 block opacity-75">{product.category}</span>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{product.model}</h3>
                  <span className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-bold leading-none text-lime-700">
                    {product.price}
                  </span>
                </div>
                <dl className="mt-4 space-y-1 rounded-lg bg-white p-4 text-sm">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-3">
                      <dt className="text-slate-500">{spec.label}</dt>
                      <dd className="font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
      </section>

      <section className="bg-lime-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Before you choose</h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHECKLIST.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6">
                <dt className="text-lg font-semibold text-slate-900">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-lime-500 px-4 py-14 text-center text-slate-900">
        <h2 className="text-2xl font-bold sm:text-3xl">Not sure which battery fits your vehicle?</h2>
        <p className="mt-3">Share your vehicle details and our team will help you choose.</p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-7 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Contact us
        </Link>
      </section>
    </main>
  );
}
