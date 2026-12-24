import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Product = {
  slug: string;
  category: string;
  model: string;
  price: string;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
};

const EMPTY_SPECS = [
  { label: 'Voltage', value: 'To be added' },
  { label: 'Capacity', value: 'To be added' },
  { label: 'Cycle life', value: 'To be added' },
  { label: 'Weight', value: 'To be added' },
  { label: 'Warranty', value: 'To be added' },
];

// Placeholder data: replace with the real products.
const PRODUCTS: Product[] = [
  {
    slug: 'model-1',
    category: 'Solar Storage',
    model: 'Apnar model name',
    price: '৳ 00,000',
    image: '/img/product-01.webp',
    description: 'Add a short description of this battery.',
    specs: EMPTY_SPECS,
  },
  {
    slug: 'model-2',
    category: 'IPS & UPS',
    model: 'Model 2',
    price: '৳ 00,000',
    image: '/img/product-02.png',
    description: 'Add a short description of this battery.',
    specs: EMPTY_SPECS,
  },
  {
    slug: 'model-3',
    category: 'E-Rickshaw & EV',
    model: 'Model 3',
    price: '৳ 00,000',
    image: '/img/product-03.webp',
    description: 'Add a short description of this battery.',
    specs: EMPTY_SPECS,
  },
  {
    slug: 'model-4',
    category: 'Industrial',
    model: 'Model 4',
    price: '৳ 00,000',
    image: '/img/product-04.webp',
    description: 'Add a short description of this battery.',
    specs: EMPTY_SPECS,
  },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug);
  return { title: product?.model ?? 'Product not found' };
}

export default async function ProductDetailsPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug);

  if (!product) notFound();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Link href="/" className="text-sm font-medium text-lime-700 hover:underline">
        Back to all products
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square rounded-lg bg-lime-500">
          <Image
            src={product.image}
            alt={`${product.model} lithium battery`}
            fill
            priority
            loading="eager"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-10"
          />
        </div>

        <div>
          <p className="text-slate-500">{product.category}</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">{product.model}</h1>
          <p className="mt-4 text-2xl font-bold text-lime-700">{product.price}</p>
          <p className="mt-4 leading-relaxed text-slate-600">{product.description}</p>

          <h2 className="mt-8 text-lg font-semibold text-slate-900">Specifications</h2>
          <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4 py-3">
                <dt className="text-slate-500">{spec.label}</dt>
                <dd className="font-medium text-slate-900">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/request-quote"
            className="mt-8 inline-block rounded-lg bg-lime-500 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-lime-400"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </main>
  );
}
