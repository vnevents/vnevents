import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowRight, Calendar, Sparkles, Camera, Music, Truck, Package, Star, Quote } from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import destination from "@/assets/destination.jpg";
import svcEvents from "@/assets/svc-events.jpg";
import svcDecor from "@/assets/svc-decor.jpg";
import svcEntertainment from "@/assets/svc-entertainment.jpg";
import svcPhoto from "@/assets/svc-photo.jpg";
import svcLogistics from "@/assets/svc-logistics.jpg";
import svcRentals from "@/assets/svc-rentals.jpg";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { SERVICES, SITE, waLink } from "@/lib/site";
import { GALLERY } from "@/lib/gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VN Events & Productions — Luxury Weddings & Events, Visakhapatnam" },
      {
        name: "description",
        content:
          "VN Events & Productions crafts unforgettable destination weddings, decor, entertainment & full-scale event productions across India. Available 24/7.",
      },
      { property: "og:title", content: "VN Events & Productions" },
      { property: "og:description", content: "Crafting timeless celebrations across India." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const ICONS = [Calendar, Sparkles, Music, Camera, Truck, Package];
const SVC_IMGS = [svcEvents, svcDecor, svcEntertainment, svcPhoto, svcLogistics, svcRentals];

const TESTIMONIALS = [
  {
    name: "Priya & Aditya",
    role: "Destination Wedding, Goa",
    quote:
      "VN Events transformed our 3-day wedding into a fairytale. Every detail — from the floral mandap to guest hospitality — was flawless.",
  },
  {
    name: "Sandeep R.",
    role: "Corporate Gala, Hyderabad",
    quote:
      "Their production team handled a 1500-guest gala with precision. The decor and entertainment exceeded expectations.",
  },
  {
    name: "Meera Sharma",
    role: "Sangeet & Reception",
    quote:
      "Truly the most professional and creative team in Vizag. Our guests are still talking about the sangeet night!",
  },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={hero} alt="VN Events luxury wedding" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </motion.div>

        <div className="container-x relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex items-center gap-3 justify-center mb-6"
          >
            <span className="h-px w-12 bg-gold/70" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Since Day One</span>
            <span className="h-px w-12 bg-gold/70" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05]"
          >
            <span className="block text-white">VN EVENTS</span>
            <span className="block text-gold-gradient mt-2">&amp; PRODUCTIONS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-white/80 leading-relaxed"
          >
            Bespoke destination weddings, lavish celebrations and large-scale productions —
            designed with intention, delivered with grace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase bg-gold-gradient text-black rounded-sm shadow-gold hover:bg-gold-gradient-hover transition"
            >
              Plan Your Event <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase border border-gold text-gold hover:bg-gold hover:text-black rounded-sm transition"
            >
              <FaWhatsapp className="h-4 w-4" /> Contact via WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/60 text-[10px] tracking-[0.4em] uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative">
              <img
                src={about}
                alt="VN Events about"
                className="w-full h-[520px] object-cover rounded-sm"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-gold-gradient text-black px-8 py-6 rounded-sm shadow-gold">
                <div className="font-display text-4xl font-bold">15+</div>
                <div className="text-xs tracking-[0.2em] uppercase">Years of Excellence</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Who We Are</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
              A house of <span className="text-gold-gradient">storytellers,</span> designers &amp; producers.
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              VN Events &amp; Productions is Visakhapatnam's premier luxury event company —
              specialising in destination weddings, large-format celebrations and full-scale
              productions across India. From the first conversation to the final farewell, our
              team crafts every detail with precision and soul.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              We believe great events are remembered for how they feel. So we design moments —
              not just decor.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { n: "500+", l: "Events" },
                { n: "24/7", l: "Available" },
                { n: "Pan", l: "India" },
              ].map((s) => (
                <div key={s.l} className="text-center border border-gold/25 py-4 rounded-sm">
                  <div className="font-display text-2xl text-gold-gradient font-bold">{s.n}</div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-white/60 mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold hover:text-white transition"
            >
              Discover Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-gradient-to-b from-background via-[#0a0a0a] to-background">
        <div className="container-x">
          <SectionTitle
            eyebrow="What We Do"
            title="Curated Services"
            subtitle="Six pillars of expertise, woven together to deliver weddings and events of uncommon beauty."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal key={s.slug} delay={i * 0.08}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group block relative h-[420px] overflow-hidden rounded-sm border border-gold/20"
                  >
                    <img
                      src={SVC_IMGS[i]}
                      alt={s.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    <div className="absolute inset-0 p-7 flex flex-col justify-end">
                      <div className="h-12 w-12 mb-4 grid place-items-center rounded-full bg-gold-gradient text-black">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm text-white/70 leading-relaxed">{s.short}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                        Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESTINATION WEDDING HIGHLIGHT */}
      <section className="relative section-pad overflow-hidden">
        <div className="absolute inset-0">
          <img src={destination} alt="Destination wedding" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="container-x relative z-10 text-center max-w-3xl">
          <Reveal>
            <div className="flex items-center gap-3 justify-center mb-5">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Our Signature</span>
              <span className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-gold-gradient">
              Destination Weddings
            </h2>
            <p className="mt-6 text-white/80 leading-relaxed text-lg">
              From the palaces of Rajasthan to the beaches of Goa and Bali — we plan, produce
              and execute destination weddings with end-to-end mastery. Logistics, hospitality,
              decor, entertainment, photography — one team, one vision.
            </p>
            <a
              href={waLink("Hi VN Events, I'd like to plan a destination wedding.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase bg-gold-gradient text-black rounded-sm shadow-gold"
            >
              <FaWhatsapp className="h-4 w-4" /> Start Planning
            </a>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-pad bg-background">
        <div className="container-x">
          <SectionTitle
            eyebrow="Moments"
            title="A Glimpse Into Our Work"
            subtitle="Every event is a chapter. Here are a few of our favourite frames."
          />
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {GALLERY.slice(0, 8).map((g, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="relative overflow-hidden aspect-[4/5] group cursor-pointer">
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-[0.25em] border border-gold text-gold hover:bg-gold hover:text-black transition rounded-sm"
            >
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-gradient-to-b from-background to-[#0a0a0a]">
        <div className="container-x">
          <SectionTitle eyebrow="Kind Words" title="From Our Clients" />
          <div className="mt-14 grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="h-full bg-card border border-gold/20 p-8 rounded-sm relative">
                  <Quote className="absolute top-6 right-6 h-10 w-10 text-gold/15" />
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-white/80 leading-relaxed italic">"{t.quote}"</p>
                  <div className="mt-6 pt-5 border-t border-gold/20">
                    <div className="font-display text-lg text-gold-gradient font-semibold">
                      {t.name}
                    </div>
                    <div className="text-xs tracking-[0.2em] uppercase text-white/55 mt-1">
                      {t.role}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden bg-burgundy/30">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-[#1a0a0a] to-black" />
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-gold-gradient">
              Let's Create Something Unforgettable
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/75 text-lg">
              Reach out for a complimentary consultation. We're available 24/7 — every day of
              the year.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase bg-gold-gradient text-black rounded-sm shadow-gold"
              >
                Plan Your Event
              </Link>
              <a
                href={`tel:+${SITE.primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase border border-gold text-gold hover:bg-gold hover:text-black transition rounded-sm"
              >
                Call +91 {SITE.phone[0]}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
