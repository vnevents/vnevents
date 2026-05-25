import Reveal from "./Reveal";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && (
        <div className="flex items-center gap-3 justify-center mb-4">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-[11px] tracking-[0.4em] uppercase text-gold">{eyebrow}</span>
          <span className="h-px w-10 bg-gold/60" />
        </div>
      )}
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-white">
        <span className="text-gold-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-white/70 leading-relaxed">{subtitle}</p>
      )}
    </Reveal>
  );
}
