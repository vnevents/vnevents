import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/site";
import svcEvents from "@/assets/svc-events.jpg";
import svcDecor from "@/assets/svc-decor.jpg";
import svcEntertainment from "@/assets/svc-entertainment.jpg";
import svcPhoto from "@/assets/svc-photo.jpg";
import svcLogistics from "@/assets/svc-logistics.jpg";
import svcRentals from "@/assets/svc-rentals.jpg";

const IMGS = [svcEvents, svcDecor, svcEntertainment, svcPhoto, svcLogistics, svcRentals];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — VN Events & Productions" },
      {
        name: "description",
        content:
          "Explore VN Events & Productions services: event management, decor, entertainment, photography, logistics, and production rentals.",
      },
      { property: "og:title", content: "Our Services — VN Events & Productions" },
      { property: "og:description", content: "Six pillars of luxury event expertise." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Six pillars of expertise, brought together with care to deliver luxury celebrations of every scale."
        image={svcEvents}
      />
      <section className="section-pad">
        <div className="container-x grid md:grid-cols-2 gap-8">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.1}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group block relative h-[460px] overflow-hidden rounded-sm border border-gold/20"
              >
                <img
                  src={IMGS[i]}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="absolute inset-0 p-9 flex flex-col justify-end">
                  <div className="text-[11px] tracking-[0.35em] uppercase text-gold mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-white/75 leading-relaxed max-w-md">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                    Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
