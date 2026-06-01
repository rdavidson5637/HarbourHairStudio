import type { Metadata } from "next";
import AnimateInView from "@/components/AnimateInView";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import { SERVICE_SECTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services & Prices",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services & Prices" gradient />

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {SERVICE_SECTIONS.map((section, si) => (
            <AnimateInView key={section.title} delay={si * 0.05}>
              <div className={si > 0 ? "mt-14 border-t border-gray-100 pt-14" : ""}>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  {section.title}
                </h2>
                <ul className="mt-6 space-y-0">
                  {section.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 border-b border-gray-50 py-4 last:border-0"
                    >
                      <span className="text-ink-muted">{item.name}</span>
                      <span className="shrink-0 font-medium text-ink">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateInView>
          ))}

          <AnimateInView className="mt-14">
            <div className="rounded-2xl bg-blush-light p-6 text-sm leading-relaxed text-ink-muted md:p-8">
              <p>
                <strong className="text-ink">Please note:</strong> Prices are a
                guide and may vary depending on hair length and thickness. A
                consultation is always offered before colour services. Patch tests
                required 48 hours before colour appointments.
              </p>
            </div>
          </AnimateInView>

          <AnimateInView className="mt-12 text-center">
            <Button href="/book" className="px-10 py-4 text-base">
              Book Now
            </Button>
          </AnimateInView>
        </div>
      </section>
    </>
  );
}
