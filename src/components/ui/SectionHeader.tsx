import { AnimatedSection } from "./AnimatedSection";

interface Props {
  eyebrow:   string;
  title:     string;
  subtitle?: string;
  center?:   boolean;
  delay?:    number;
}

export function SectionHeader({
  eyebrow, title, subtitle, center = true, delay = 0,
}: Props) {
  return (
    <AnimatedSection
      delay={delay}
      className={`mb-14 ${center ? "text-center" : ""}`}
    >
      <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
        {eyebrow}
      </span>
      <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-white/45 text-lg font-body mt-4 leading-relaxed ${center ? "max-w-2xl mx-auto" : "max-w-2xl"}`}>
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
