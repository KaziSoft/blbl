'use client';

import type { FormEvent } from 'react';
import Image from 'next/image';

const field =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-500/40';
const label = 'block text-sm font-medium text-slate-900';

const PRODUCTS = [
  'Solar Storage Battery',
  'IPS & UPS Battery',
  'E-Rickshaw & EV Battery',
  'Industrial Battery',
  'Custom Battery Pack',
  'Not sure yet',
];

// Field name and the wording used in the email.
const LABELS = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  company: 'Company',
  product: 'Battery type',
  voltage: 'Voltage',
  capacity: 'Capacity',
  quantity: 'Quantity',
  details: 'Details',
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

export default function RequestQuote() {
  // Opens the visitor's email app with the request filled in.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const body = Object.entries(LABELS)
      .map(([key, text]) => `${text}: ${data.get(key) || '-'}`)
      .join('\n');
    const subject = `Quote request: ${data.get('product')} (${data.get('name')})`;

    window.location.href = `mailto:info@blbl.com.bd?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="bg-white text-slate-600">
      <HeroSection
        title="Request a Quote"
        description="Tell us what you need to power, and we will prepare a quote for you."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Photo: put your own at public/img/quote-battery.jpg */}
        <div className="relative min-h-72 overflow-hidden rounded-3xl bg-slate-100 sm:min-h-96">
          <Image
            src="/img/quote-battery.jpg"
            alt="Lithium battery from Bangladesh Lithium Batteries Ltd."
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <form onSubmit={handleSubmit} className="rounded-3xl bg-lime-50 p-6 sm:p-8">
            <fieldset>
              <legend className="text-xl font-bold text-slate-900">Your details</legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  Name *
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className={label}>
                  Phone *
                  <input name="phone" type="tel" required autoComplete="tel" className={field} />
                </label>
                <label className={label}>
                  Email
                  <input name="email" type="email" autoComplete="email" className={field} />
                </label>
                <label className={label}>
                  Company
                  <input name="company" autoComplete="organization" className={field} />
                </label>
              </div>
            </fieldset>
    
            <fieldset className="mt-8">
              <legend className="text-xl font-bold text-slate-900">Battery requirement</legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  Battery type *
                  <select name="product" required defaultValue="" className={field}>
                    <option value="" disabled>
                      Select one
                    </option>
                    {PRODUCTS.map((product) => (
                      <option key={product}>{product}</option>
                    ))}
                  </select>
                </label>
                <label className={label}>
                  Quantity *
                  <input name="quantity" type="number" min={1} defaultValue={1} required className={field} />
                </label>
                <label className={label}>
                  Voltage (if known)
                  <input name="voltage" placeholder="e.g. 48V" className={field} />
                </label>
                <label className={label}>
                  Capacity (if known)
                  <input name="capacity" placeholder="e.g. 100Ah" className={field} />
                </label>
              </div>
    
              <label className={`${label} mt-5`}>
                What do you want to power?
                <textarea name="details" rows={4} maxLength={800} className={field} />
              </label>
            </fieldset>
    
            <button
              type="submit"
              className="mt-6 w-full cursor-pointer rounded-lg bg-slate-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-lime-600 focus-visible:ring-offset-2"
            >
              Open email to send request
            </button>
          </form>
          <p className="mt-6 text-center text-sm">
            Prefer to talk? Call{' '}
            <a href="tel:+8801730068810" className="font-semibold text-lime-700">+8801730068810</a> or{' '}
            <a href="tel:+8801730068811" className="font-semibold text-lime-700">+8801730068811</a>, Sunday to
            Thursday, 10:00 AM to 6:00 PM.
          </p>
        </div>
      </section>
    </main>
  );
}