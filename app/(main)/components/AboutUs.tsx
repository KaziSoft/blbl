import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BatteryCharging, ShieldCheck, Headset, Sun, PlugZap, Bike, Factory } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Bangladesh Lithium Batteries Ltd.',
  description: 'About Bangladesh Lithium Batteries Ltd. (BLBL) and our lithium battery solutions.',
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

const VALUES = [
  {
    icon: BatteryCharging,
    title: 'Dependable power',
    text: 'We focus on batteries that suit the job, so your equipment keeps running.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety first',
    text: 'Correct protection, charging and handling guide every recommendation we make.',
  },
  {
    icon: Headset,
    title: 'Support after the sale',
    text: 'Help with installation, care and warranty questions when you need it.',
  },
];

const SOLUTIONS = [
  { icon: Sun, name: 'Solar energy storage' },
  { icon: PlugZap, name: 'IPS and UPS backup' },
  { icon: Bike, name: 'E-rickshaws and EVs' },
  { icon: Factory, name: 'Industrial equipment' },
];

const heading = 'text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl';

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-600">
      <HeroSection
        title="About Us"
        description="Bangladesh Lithium Batteries Ltd. (BLBL) provides lithium battery solutions for homes, businesses and transport."
      />

      {/* Who we are */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className={heading}>Who we are</h2>
          <p className="mt-4 leading-relaxed">
            BLBL is a lithium battery company based in Gulshan, Dhaka. We help customers choose
            and use batteries for solar storage, backup power, electric vehicles and industry.
          </p>
          <p className="mt-4 leading-relaxed">
            Every customer uses power differently. We start by understanding what you need to run,
            then recommend a battery that fits.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-4">
          {SOLUTIONS.map(({ icon: Icon, name }) => (
            <li key={name} className="rounded-2xl bg-lime-100 p-6">
              <Icon aria-hidden className="h-8 w-8 text-lime-800" />
              <p className="mt-6 font-semibold text-slate-900">{name}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Mission and vision */}
      <section className="bg-lime-500 text-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className={heading}>Our mission</h2>
            <p className="mt-4 text-lg leading-relaxed">
              To make reliable lithium power easy to choose, use and maintain.
            </p>
          </div>
          <div>
            <h2 className={heading}>Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed">
              A Bangladesh where homes, businesses and vehicles run on cleaner, dependable energy.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className={`${heading} text-center`}>What we stand for</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-slate-200 p-6">
              <Icon aria-hidden className="h-8 w-8 text-lime-700" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-lg bg-slate-900 px-7 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
