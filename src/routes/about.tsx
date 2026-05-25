import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Award, Globe2, Sparkles, Heart, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import about from "@/assets/about.jpg";
import destination from "@/assets/destination.jpg";
import svcDecor from "@/assets/svc-decor.jpg";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VN Events & Productions" },
      {
        name: "description",
        content:
          "Learn about VN Events & Productions — Visakhapatnam's leading luxury event & destination wedding planning company, available 24/7.",
      },
      { property: "og:title", content: "About VN Events & Productions" },
      { property: "og:description", content: "Our story, philosophy and why we exist." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const WHY = [
  { icon: Clock, t: "Available 24/7", d: "Round-the-clock support every day of the year. Your event, our priority." },
  { icon: Globe2, t: "Destination Experts", d: "Seamless destination weddings across India and abroad — palaces, beaches, hill stations." },
  { icon: Award, t: "Award-Winning Team", d: "15+ years of crafting iconic events with a creative team rooted in design." },
  { icon: Sparkles, t: "Bespoke Design", d: "Every event is built from scratch — no templates, no shortcuts." },
  { icon: Heart, t: "End-to-End Care", d: "From concept to clean-up, we handle every detail with grace." },
  { icon: Users, t: "Trusted by Hundreds", d: "500+ celebrations and a growing family of clients who return to us." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="A story of design, devotion, and detail — woven into every celebration we touch."
        image={about}
      />

      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <img src={about} alt="Our story" className="w-full rounded-sm" loading="lazy" />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Our Story</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
              Designing celebrations with <span className="text-gold-gradient">soul</span>.
            </h2>
            <p className="mt-6 text-white/75 leading-relaxed">
              Born in the coastal city of Visakhapatnam, VN Events &amp; Productions began with a
              simple belief — that every celebration deserves the rigour of a great theatre
              production and the intimacy of a family gathering.
            </p>
            <p className="mt-4 text-white/75 leading-relaxed">
              Over the years, our work has spanned hundreds of weddings, corporate galas,
              private milestones and large-scale productions. What unites them is a singular
              standard: nothing leaves our hands until it is exquisite.
            </p>
            <p className="mt-4 text-white/75 leading-relaxed">
              Today we are a 50+ member family of planners, designers, technicians and
              storytellers, operating across India with destination expertise at our core.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-gradient-to-b from-background to-[#0a0a0a]">
        <div className="container-x">
          <SectionTitle
            eyebrow="Why VN Events"
            title="Six reasons to choose us"
            subtitle="The things we obsess over, so you don't have to."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07}>
                <div className="h-full bg-card border border-gold/20 p-8 rounded-sm hover:border-gold/60 transition group">
                  <div className="h-14 w-14 grid place-items-center rounded-full bg-gold-gradient text-black mb-5 group-hover:scale-110 transition">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{w.t}</h3>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <Reveal delay={0.15} className="order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Our Signature</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
              Destination weddings, <span className="text-gold-gradient">elevated</span>.
            </h2>
            <p className="mt-6 text-white/75 leading-relaxed">
              We've planned weddings in palaces, on private beaches, atop hill resorts and inside
              heritage forts. Our destination wedding expertise covers logistics, hospitality,
              local vendor networks, permits and full creative production.
            </p>
            <ul className="mt-6 space-y-3 text-white/75">
              {[
                "Pan-India and overseas destinations",
                "End-to-end guest hospitality",
                "Local vendor & permits expertise",
                "On-ground 24/7 coordination",
              ].map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="text-gold mt-1">◆</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink("Hi VN Events, I'd like to plan a destination wedding.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold bg-gold-gradient text-black rounded-sm shadow-gold"
            >
              <FaWhatsapp className="h-4 w-4" /> Plan a Destination Wedding
            </a>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <img src={destination} alt="Destination wedding" className="w-full rounded-sm" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={svcDecor} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/85" />
        </div>
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-gold-gradient">
              Available 24 Hours · All Days
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/75">
              Speak with our event consultants any time. We'd love to bring your vision to life.
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold bg-gold-gradient text-black rounded-sm shadow-gold"
            >
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
