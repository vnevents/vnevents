import { Link } from "@tanstack/react-router";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaHeart } from "react-icons/fa";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Globe,
  Home,
  Info,
  Briefcase,
  Image,
  Star,
} from "lucide-react";
import logo from "@/assets/vn-logo.png";
import { SERVICES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/25 pt-20 pb-8">
      <div className="container-x grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3 mb-6">
            <img src={logo} alt="VN Events" className="h-10 w-auto" />
            <div className="leading-tight">
              <div className="font-display text-base text-gold-gradient font-semibold tracking-wider">
                VN EVENTS
              </div>
              <div className="text-[10px] tracking-[0.3em] text-white/70">
                &amp; PRODUCTIONS
              </div>
            </div>
          </Link>
          <p className="mt-5 text-sm text-white/65 leading-relaxed">
            Crafting timeless celebrations across India. Specialists in luxury weddings,
            destination events, and large-scale productions.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="h-10 w-10 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition"
            >
              <FaFacebookF className="h-4 w-4" />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="h-10 w-10 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition"
            >
              <FaInstagram className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${SITE.primaryPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="h-10 w-10 grid place-items-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-black transition"
            >
              <FaWhatsapp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5 flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Home className="h-4 w-4 text-gold shrink-0" />
              <Link to="/" className="hover:text-gold transition">Home</Link>
            </li>
            <li className="flex items-center gap-2">
              <Info className="h-4 w-4 text-gold shrink-0" />
              <Link to="/about" className="hover:text-gold transition">About</Link>
            </li>
            <li className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-gold shrink-0" />
              <Link to="/services" className="hover:text-gold transition">Services</Link>
            </li>
            <li className="flex items-center gap-2">
              <Image className="h-4 w-4 text-gold shrink-0" />
              <Link to="/gallery" className="hover:text-gold transition">Gallery</Link>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold shrink-0" />
              <Link to="/contact" className="hover:text-gold transition">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5 flex items-center gap-2">
            <Star className="h-4 w-4" />
            Services
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            {SERVICES.map((s) => (
              <li key={s.slug} className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-gold shrink-0" />
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="hover:text-gold transition"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.25em] text-gold mb-5">Get In Touch</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                {SITE.phone.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="block hover:text-gold transition">
                    +91 {p}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold transition break-all">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>{SITE.website}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-14">
        <div className="gold-divider" />
        <div className="flex flex-col items-center justify-center gap-3 py-6 text-xs text-white/55">
          <p>© {new Date().getFullYear()} VN EVENTS. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <FaHeart className="h-3 w-3 text-gold" /> by{" "}
            <a
              href="https://staffarc.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline font-semibold"
            >
              StaffArc
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
