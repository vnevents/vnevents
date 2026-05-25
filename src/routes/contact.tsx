import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";
import { Mail, MapPin, Phone, Clock, Globe } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES, SITE, waLink } from "@/lib/site";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VN Events & Productions" },
      {
        name: "description",
        content:
          "Get in touch with VN Events & Productions. Call, email or message us on WhatsApp — available 24/7 in Visakhapatnam.",
      },
      { property: "og:title", content: "Contact VN Events & Productions" },
      { property: "og:description", content: "Speak with our event consultants 24/7." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const buildMessage = () => {
    const lines = [
      "Hello VN Events, I would like to inquire about your services.",
      "",
      form.name && `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.service && `Service: ${form.service}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Let's start a conversation. Our consultants are available 24 hours, every day of the year."
        image={about}
      />

      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Get In Touch</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
              We'd love to hear about <span className="text-gold-gradient">your event</span>.
            </h2>
            <p className="mt-5 text-white/70 leading-relaxed">
              Tell us a bit about what you're planning and we'll get back to you within a few
              hours. For instant chat, message us on WhatsApp.
            </p>

            <div className="mt-10 space-y-6">
              <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone">
                {SITE.phone.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="block hover:text-gold transition">
                    +91 {p}
                  </a>
                ))}
              </InfoRow>
              <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                <a href={`mailto:${SITE.email}`} className="hover:text-gold transition break-all">
                  {SITE.email}
                </a>
              </InfoRow>
              <InfoRow icon={<Globe className="h-5 w-5" />} label="Website">
                <span>{SITE.website}</span>
              </InfoRow>
              <InfoRow icon={<MapPin className="h-5 w-5" />} label="Office">
                <span>{SITE.address}</span>
              </InfoRow>
              <InfoRow icon={<Clock className="h-5 w-5" />} label="Hours">
                <span>{SITE.hours}</span>
              </InfoRow>
            </div>

            <div className="mt-10 flex gap-3">
              <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer"
                 className="h-11 w-11 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition">
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer"
                 className="h-11 w-11 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition">
                <FaInstagram className="h-4 w-4" />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer"
                 className="h-11 w-11 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition">
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-gold/25 p-8 md:p-10 rounded-sm space-y-5"
            >
              <h3 className="font-display text-2xl text-gold-gradient mb-2">Enquiry Form</h3>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required />
              </div>
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />

              <div>
                <label className="block text-[11px] tracking-[0.25em] uppercase text-white/60 mb-2">
                  Service
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/40 border border-gold/30 px-4 py-3 text-white focus:border-gold focus:outline-none transition rounded-sm"
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Destination Wedding Planning">Destination Wedding Planning</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.25em] uppercase text-white/60 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event…"
                  className="w-full bg-black/40 border border-gold/30 px-4 py-3 text-white focus:border-gold focus:outline-none transition rounded-sm resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold bg-gold-gradient text-black rounded-sm shadow-gold hover:bg-gold-gradient-hover transition flex-1"
                >
                  Send via WhatsApp
                </button>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold border border-gold text-gold hover:bg-gold hover:text-black rounded-sm transition"
                >
                  <FaWhatsapp className="h-4 w-4" /> Checkout via WhatsApp
                </a>
              </div>
              <p className="text-xs text-white/50 pt-2">
                On submit, you'll be redirected to WhatsApp with your message pre-filled.
              </p>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="border border-gold/25 rounded-sm overflow-hidden">
              <iframe
                title="VN Events location"
                src="https://www.google.com/maps?q=Lawsons+Bay+Colony,+Visakhapatnam&output=embed"
                className="w-full h-[420px] grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="h-11 w-11 shrink-0 grid place-items-center rounded-full bg-gold-gradient text-black">
        {icon}
      </div>
      <div>
        <div className="text-[11px] tracking-[0.3em] uppercase text-gold mb-1">{label}</div>
        <div className="text-white/80 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label, name, type = "text", value, onChange, required,
}: {
  label: string; name: string; type?: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.25em] uppercase text-white/60 mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-black/40 border border-gold/30 px-4 py-3 text-white focus:border-gold focus:outline-none transition rounded-sm"
      />
    </div>
  );
}
