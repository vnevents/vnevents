import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { GALLERY } from "@/lib/gallery";
import svcDecor from "@/assets/svc-decor.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — VN Events & Productions" },
      {
        name: "description",
        content: "A curated gallery of luxury weddings and events by VN Events & Productions.",
      },
      { property: "og:title", content: "Gallery — VN Events & Productions" },
      { property: "og:description", content: "Moments from our weddings and events." },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const prev = () =>
    setActive((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length));
  const next = () =>
    setActive((i) => (i === null ? null : (i + 1) % GALLERY.length));

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A selection of our favourite frames — weddings, decor, productions and quiet candid moments."
        image={svcDecor}
      />

      <section className="section-pad">
        <div className="container-x">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {GALLERY.map((g, i) => (
              <Reveal key={i} delay={Math.min(i * 0.03, 0.4)}>
                <button
                  onClick={() => setActive(i)}
                  className="group relative mb-4 block w-full overflow-hidden break-inside-avoid"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition" />
                  <div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold bg-black/60 px-3 py-1.5">
                      View
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 text-white/80 hover:text-gold z-10"
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 text-white/80 hover:text-gold z-10"
              aria-label="Previous"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 text-white/80 hover:text-gold z-10"
              aria-label="Next"
            >
              <ChevronRight className="h-10 w-10" />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              src={GALLERY[active].src.replace("w=1200", "w=1800")}
              alt={GALLERY[active].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] object-contain rounded-sm shadow-gold"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
