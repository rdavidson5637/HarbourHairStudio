"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimateInView from "@/components/AnimateInView";
import Button from "@/components/Button";
import Stars from "@/components/Stars";
import {
  GALLERY_GRADIENTS,
  SERVICE_PREVIEW,
  SITE,
  TESTIMONIALS,
  TRUST_ITEMS,
  WHY_CHOOSE,
} from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-hero-gradient">
        <motion.div
          className="absolute right-[10%] top-[20%] h-64 w-64 rounded-full bg-blush/60 blur-3xl"
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[15%] left-[5%] h-48 w-48 rounded-full bg-rose/10 blur-2xl"
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[25%] bottom-[30%] h-32 w-32 rounded-full border border-rose/20 bg-blush/40"
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-20 lg:px-8 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="mb-4 text-sm font-medium tracking-widest text-rose uppercase">
              Carrickfergus · Northern Ireland
            </p>
            <h1 className="font-display text-5xl leading-[1.1] font-semibold tracking-tight text-ink md:text-6xl lg:text-7xl">
              Your Hair.
              <br />
              Your Confidence.
              <br />
              <span className="text-rose">Your Way.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
              Award-winning stylists in the heart of Carrickfergus. Walk-ins
              always welcome.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/book">Book an Appointment</Button>
              <Button href="/services" variant="outline">
                Explore Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-gray-100 bg-white py-5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView>
            <p className="text-center text-sm font-medium tracking-wide text-ink-muted md:text-base">
              {TRUST_ITEMS.join(" · ")}
            </p>
          </AnimateInView>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
              What We Do Best
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-muted">
              From everyday cuts to show-stopping colour — we&apos;ve got you
              covered.
            </p>
          </AnimateInView>

          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {SERVICE_PREVIEW.map((service, i) => (
              <AnimateInView key={service.name} delay={i * 0.1}>
                <Link
                  href={service.href}
                  className="group relative flex aspect-square flex-col items-center justify-center rounded-2xl bg-blush p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="mb-4 text-4xl md:text-5xl">{service.icon}</span>
                  <h3 className="font-display text-lg font-semibold text-ink md:text-xl">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">{service.description}</p>
                  <p className="mt-3 font-medium text-rose">from {service.price}</p>
                  <span className="mt-4 text-sm font-medium text-rose opacity-0 transition-opacity group-hover:opacity-100">
                    Learn More →
                  </span>
                </Link>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-blush-light py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
              Why Choose Harbour
            </h2>
          </AnimateInView>

          <div className="grid gap-8 md:grid-cols-3">
            {WHY_CHOOSE.map((item, i) => (
              <AnimateInView key={item.title} delay={i * 0.1}>
                <div className="rounded-2xl bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
              Loved by Our Clients
            </h2>
          </AnimateInView>

          <div className="scrollbar-hide -mx-6 flex gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:gap-8">
            {TESTIMONIALS.map((t, i) => (
              <AnimateInView
                key={t.name}
                delay={i * 0.1}
                className="w-[85vw] shrink-0 md:w-auto"
              >
                <div className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-8 shadow-soft">
                  <Stars />
                  <blockquote className="mt-4 flex-1 text-ink-muted leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 border-t border-gray-100 pt-4">
                    <p className="font-medium text-ink">{t.name}</p>
                    <p className="text-sm text-rose">{t.service}</p>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram gallery strip */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateInView className="mb-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
              Follow Our Work{" "}
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose transition-colors hover:text-rose-dark"
              >
                {SITE.instagramHandle}
              </a>
            </h2>
          </AnimateInView>

          <div className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
            {GALLERY_GRADIENTS.map((gradient, i) => (
              <AnimateInView key={i} delay={i * 0.05}>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${gradient}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-all duration-300 group-hover:bg-ink/20">
                    <svg
                      className="h-8 w-8 scale-0 text-white transition-transform duration-300 group-hover:scale-100"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </a>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-blush py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <AnimateInView>
            <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
              Ready for a Fresh Look?
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Book online or just walk in — we&apos;d love to see you.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/book">Book Now</Button>
              <Button href={SITE.phoneHref} variant="outline">
                Call Us: {SITE.phone}
              </Button>
            </div>
          </AnimateInView>
        </div>
      </section>
    </>
  );
}
