import Image from 'next/image';
import Link from 'next/link';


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
    model: 'Model 1',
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

const ProductsPage = () => (
  <section aria-labelledby="products-heading" className="bg-white py-16 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 id="products-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Our lithium batteries
      </h2>

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <li key={product.slug} className="mx-auto w-full max-w-xs">
            <Link
              href={`/products/${product.slug}`}
              className="group relative block h-full overflow-hidden rounded-lg bg-lime-500 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-lime-700 focus-visible:ring-offset-2"
            >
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
                <span className="mt-4 block rounded-lg bg-slate-900 py-2.5 text-center text-sm font-semibold text-white transition-colors group-hover:bg-slate-700">
                  View Details
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProductsPage;
