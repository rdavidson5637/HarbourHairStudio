import AnimateInView from "./AnimateInView";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
}

export default function PageHero({
  title,
  subtitle,
  gradient = false,
}: PageHeroProps) {
  return (
    <section
      className={`pt-32 pb-16 md:pt-40 md:pb-20 ${
        gradient ? "bg-pink-gradient" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <AnimateInView>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-muted">
              {subtitle}
            </p>
          )}
        </AnimateInView>
      </div>
    </section>
  );
}
