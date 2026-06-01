import type { Metadata } from "next";
import AnimateInView from "@/components/AnimateInView";
import PageHero from "@/components/PageHero";
import { TEAM, VALUES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Meet The Team",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Meet The Team" />

      {/* Story */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <AnimateInView>
            <div className="rounded-2xl bg-blush-light p-8 md:p-12">
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Our Story
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-ink-muted">
                <p>
                  Harbour Hair Studio opened its doors in 2016 with one simple
                  goal — to make every client feel truly looked after. Founded
                  by Claire Hannon, a stylist with over 15 years experience, the
                  salon has grown into a team of 4 passionate professionals who
                  love what they do.
                </p>
                <p>
                  Nestled on the High Street in Carrickfergus, we&apos;ve built a
                  reputation for beautiful colour work, precision cuts, and a
                  warm welcome that keeps clients coming back year after year.
                  Whether you&apos;re popping in for a quick trim or planning your
                  wedding day look, you&apos;re in safe hands.
                </p>
                <p>
                  We believe great hair starts with listening. That&apos;s why every
                  appointment begins with a consultation — so we understand
                  exactly what you want and how to get you there.
                </p>
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* Team */}
      <section className="bg-blush-light py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-ink">
              The Team
            </h2>
          </AnimateInView>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <AnimateInView key={member.name} delay={i * 0.1}>
                <div className="rounded-2xl bg-white p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <div
                    className={`mx-auto h-28 w-28 rounded-full bg-gradient-to-br ${member.gradient} shadow-card`}
                  />
                  <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-rose">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {member.bio}
                  </p>
                  <span className="mt-4 inline-block rounded-full bg-blush px-4 py-1.5 text-xs font-medium text-rose">
                    {member.speciality}
                  </span>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-ink">
              What We Stand For
            </h2>
          </AnimateInView>

          <div className="grid gap-8 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <AnimateInView key={value.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-gray-100 p-8 shadow-soft">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="border-y border-gray-100 bg-white py-10">
        <AnimateInView>
          <p className="text-center text-sm font-medium tracking-widest text-ink-muted uppercase md:text-base">
            Wella Professionals · Schwarzkopf Professional · Olaplex Certified
          </p>
        </AnimateInView>
      </section>
    </>
  );
}
