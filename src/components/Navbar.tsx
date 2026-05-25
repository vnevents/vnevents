import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Info,
  Briefcase,
  Image,
  Mail,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/assets/vn-logo.png";
import { SERVICES, waLink } from "@/lib/site";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/services", label: "Services", icon: Briefcase, hasDropdown: true },
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || open ? "glass-dark border-b border-gold/20" : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="VN Events" className="h-12 w-auto md:h-14" />
          <div className="hidden sm:block leading-tight">
            <div className="font-display text-base md:text-lg text-gold-gradient font-semibold tracking-wider">
              VN EVENTS
            </div>
            <div className="text-[10px] md:text-xs tracking-[0.3em] text-white/70">
              &amp; PRODUCTIONS
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => {
            const Icon = item.icon;
            return item.hasDropdown ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setSvcOpen(true)}
                onMouseLeave={() => setSvcOpen(false)}
              >
                <Link
                  to={item.to}
                  className="flex items-center gap-1.5 text-sm uppercase tracking-[0.18em] text-white/85 hover:text-gold transition"
                  activeProps={{ className: "text-gold" }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label} <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <AnimatePresence>
                  {svcOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
                    >
                      <div className="w-72 glass-dark border border-gold/25 rounded-lg p-2 shadow-2xl">
                        <Link
                          to="/services"
                          className="block px-4 py-2 text-sm text-white/90 hover:bg-gold/10 hover:text-gold rounded-md transition flex items-center gap-2"
                        >
                          <Briefcase className="h-4 w-4" />
                          All Services
                        </Link>
                        <div className="gold-divider my-1" />
                        {SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to="/services/$slug"
                            params={{ slug: s.slug }}
                            className="block px-4 py-2 text-sm text-white/85 hover:bg-gold/10 hover:text-gold rounded-md transition flex items-center gap-2"
                          >
                            <Briefcase className="h-4 w-4" />
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-1.5 text-sm uppercase tracking-[0.18em] text-white/85 hover:text-gold transition"
                activeProps={{ className: "text-gold" }}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.2em] uppercase bg-gold-gradient text-black rounded-sm hover:bg-gold-gradient-hover shadow-gold transition"
        >
          Enquire Now
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-gold/20"
          >
            <div className="container-x py-4 flex flex-col gap-1">
              {NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="px-3 py-3 text-sm uppercase tracking-[0.18em] text-white/85 hover:text-gold border-b border-gold/10 flex items-center gap-2"
                    activeProps={{ className: "text-gold" }}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
              <div className="pl-3 pt-2 pb-3 grid grid-cols-2 gap-1">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-xs text-white/65 hover:text-gold py-1 flex items-center gap-1"
                  >
                    <Briefcase className="h-3 w-3" />
                    {s.title}
                  </Link>
                ))}
              </div>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 mx-3 mb-2 inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase bg-gold-gradient text-black rounded-sm"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
