import Image from "next/image";

export type ClientLogo = {
  name: string;
  /** Path in /public, e.g. "/logos/agno.png". The name shows if omitted. */
  logo?: string;
  /** Optional link, e.g. to the client or project page */
  href?: string;
};

type TrustedByProps = {
  clients?: ClientLogo[];
  title?: string;
  subtitle?: string;
  /** Seconds each card takes to pass. Lower is faster. */
  secondsPerLogo?: number;
};

const defaultClients: ClientLogo[] = [
  { name: "MTL", logo: "/img/logos/logo-mango.png" },
  { name: "Purple", logo: "/img/logos/purple-logo.jpg" },
  { name: "Platinum", logo: "/img/logos/platinum.png" },
  { name: "BAIL", logo: "/img/logos/logo-bail.jpeg" },
  { name: "MEV", logo: "/img/logos/logo-mev.jpg" },
];

function LogoCard({ client }: { client: ClientLogo }) {
  const content = client.logo ? (
    <div className="relative h-16 w-40">
      <Image
        src={client.logo}
        alt={client.name}
        fill
        sizes="160px"
        className="object-contain"
      />
    </div>
  ) : (
    <span className="px-4 text-center text-base font-semibold text-gray-800">
      {client.name}
    </span>
  );

  const className =
    "flex h-27.5 w-55 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)]";

  return client.href ? (
    <a href={client.href} className={className} aria-label={client.name}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export default function TrustedBy({
  clients = defaultClients,
  title = "Trusted By",
  subtitle = "Trusted by leading companies",
  secondsPerLogo = 8,
}: TrustedByProps) {
  if (clients.length === 0) return null;

  const duration = `${clients.length * secondsPerLogo}s`;

  return (
    <section className="w-full bg-white py-16">
      <style>{`
        @keyframes tb-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .tb-track { animation: tb-marquee var(--tb-duration) linear infinite; }
        .tb-marquee:hover .tb-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .tb-track { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
      </div>

      {/* Edges fade out; padding leaves room for the hover lift and shadow */}
      <div
        className="tb-marquee mt-10 overflow-hidden py-6"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div
          className="tb-track flex w-max gap-6 pr-6"
          style={{ "--tb-duration": duration } as React.CSSProperties}
        >
          {clients.map((client, index) => (
            <LogoCard key={`${client.name}-${index}`} client={client} />
          ))}
          {/* Second copy makes the loop seamless */}
          {clients.map((client, index) => (
            <div key={`${client.name}-copy-${index}`} aria-hidden="true">
              <LogoCard client={{ ...client, href: undefined }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}