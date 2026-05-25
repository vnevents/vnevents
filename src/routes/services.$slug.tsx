import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES, waLink } from "@/lib/site";
import { GALLERY } from "@/lib/gallery";
import svcEvents from "@/assets/svc-events.jpg";
import svcDecor from "@/assets/svc-decor.jpg";
import svcEntertainment from "@/assets/svc-entertainment.jpg";
import svcPhoto from "@/assets/svc-photo.jpg";
import svcLogistics from "@/assets/svc-logistics.jpg";
import svcRentals from "@/assets/svc-rentals.jpg";

const IMG_MAP: Record<string, string> = {
  "event-management": svcEvents,
  "decor": svcDecor,
  "entertainment": svcEntertainment,
  "photography": svcPhoto,
  "logistics": svcLogistics,
  "production-materials-rentals": svcRentals,
};

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return {};
    return {
      meta: [
        { title: `${s.title} — VN Events & Productions` },
        { name: "description", content: s.short },
        { property: "og:title", content: `${s.title} — VN Events` },
        { property: "og:description", content: s.short },
      ],
      links: [{ rel: "canonical", href: `/services/${s.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-4xl text-gold-gradient">Service not found</h1>
        <Link to="/services" className="mt-6 inline-block text-gold hover:underline">
          View all services
        </Link>
      </div>
    </div>
  ),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const image = IMG_MAP[service.slug];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero title={service.title} subtitle={service.short} image={image} />

      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-start">
          <Reveal>
            <img src={image} alt={service.title} className="w-full rounded-sm" loading="lazy" />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Overview</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
              <span className="text-gold-gradient">{service.title}</span>, done beautifully.
            </h2>
            <p className="mt-6 text-white/75 leading-relaxed">
              {service.description || `At VN Events & Productions, our ${service.title.toLowerCase()} service is a perfect blend of craftsmanship, design and operational excellence. We work as a single integrated team — so every detail flows seamlessly into the next.`}
            </p>
            <p className="mt-4 text-white/75 leading-relaxed">
              Whether you're hosting an intimate ceremony for fifty or a grand celebration for
              two thousand, our process scales with you while preserving the soul of your event.
            </p>

            <h3 className="mt-10 font-display text-2xl text-white">What's included</h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {service.features.map((f: string) => (
                <li key={f} className="flex gap-3 text-white/80">
                  <Check className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={waLink(`Hi VN Events, I'm interested in your ${service.title} service.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold bg-gold-gradient text-black rounded-sm shadow-gold"
              >
                <FaWhatsapp className="h-4 w-4" /> Enquire on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold border border-gold text-gold hover:bg-gold hover:text-black rounded-sm transition"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {service.slug === "production-materials-rentals" && (
        <section className="section-pad">
          <div className="container-x">
            <Reveal className="text-center mb-12">
              <div className="flex items-center gap-3 justify-center mb-4">
                <span className="h-px w-10 bg-gold/60" />
                <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Gallery</span>
                <span className="h-px w-10 bg-gold/60" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-gold-gradient">
                Reference Installations
              </h2>
              <p className="mt-4 text-white/70 max-w-2xl mx-auto">
                Explore our curated collection of luxury rentals, sofas, furniture arrangements, and production materials in action across our events.
              </p>
            </Reveal>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
              {GALLERY.slice(0, 12).map((g, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.3)}>
                  <div className="group relative mb-4 block w-full overflow-hidden break-inside-avoid rounded-sm">
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition" />
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold border border-gold text-gold hover:bg-gold hover:text-black rounded-sm transition"
              >
                View Full Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-pad bg-gradient-to-b from-background to-[#0a0a0a]">
        <div className="container-x">
          <Reveal className="text-center">
            <div className="flex items-center gap-3 justify-center mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Explore More</span>
              <span className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-gold-gradient">
              Other Services
            </h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {otherServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.1}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group block relative h-[340px] overflow-hidden rounded-sm border border-gold/20"
                >
                  <img
                    src={IMG_MAP[s.slug]}
                    alt={s.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                      View <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
