import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";

const clients = [
  { name: "Junk It Out", url: "https://junkitout.in", domain: "junkitout.in" },
  { name: "Karnataka Press", url: "https://karnatakapress.com", domain: "karnatakapress.com" },
  { name: "Chaitanya Shree Academy", url: "https://chaitanyashree.in", domain: "chaitanyashree.in" },
  { name: "Khaki Academy", url: "https://khakiacademy.in", domain: "khakiacademy.in" },
];

export default function ClientsSection() {
  return (
    <Section id="clients" tone="warm">
      <div className="max-w-2xl">
        <p className="text-eyebrow">Our Clients</p>
        <Heading as="h2" className="mt-4">
          Businesses we work with.
        </Heading>
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
          Explore the websites of some of our clients.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {clients.map((client) => (
          <a
            key={client.url}
            href={client.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:border-[var(--brand-gold)] hover:shadow-[var(--shadow-card-hover)] motion-safe:hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)]">
                {client.name}
              </h3>
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-gold-soft)] text-[var(--brand-gold-deep)] transition-colors group-hover:bg-[var(--brand-gold)] group-hover:text-white">
                ↗
              </span>
            </div>
            <span className="mt-6 text-sm text-[var(--text-secondary)]">
              {client.domain}
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
