"use client";

import { AnimatePresence, motion } from "framer-motion";
import { type FormEvent, useState } from "react";
import AnimateInView from "@/components/AnimateInView";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import {
  BOOKING_SERVICES,
  BOOKING_TIMES,
  SITE,
  STYLISTS,
} from "@/lib/constants";

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <>
      <PageHero title="Book Your Appointment" />

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl bg-blush-light p-10 text-center md:p-14"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose text-white"
                    >
                      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                    <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                      Booking request received!
                    </h2>
                    <p className="mt-4 text-ink-muted">
                      We&apos;ll confirm within 24 hours by phone or email.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-sm font-medium text-rose hover:text-rose-dark"
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                          Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                          placeholder="you@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                        placeholder="Your phone number"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-ink">
                          Service *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {BOOKING_SERVICES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="stylist" className="mb-1.5 block text-sm font-medium text-ink">
                          Stylist Preference
                        </label>
                        <select
                          id="stylist"
                          name="stylist"
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                          defaultValue="Any"
                        >
                          {STYLISTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-ink">
                          Preferred Date *
                        </label>
                        <input
                          id="date"
                          name="date"
                          type="date"
                          required
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                        />
                      </div>
                      <div>
                        <label htmlFor="time" className="mb-1.5 block text-sm font-medium text-ink">
                          Preferred Time *
                        </label>
                        <select
                          id="time"
                          name="time"
                          required
                          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select a time
                          </option>
                          {BOOKING_TIMES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-ink">
                        Additional Notes
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-4 py-3 text-ink transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                        placeholder="Tell us about your hair goals, any allergies, or special requests..."
                      />
                    </div>

                    <Button type="submit" className="w-full sm:w-auto px-10">
                      {loading ? "Sending..." : "Submit Booking Request"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2">
              <AnimateInView>
                <div className="rounded-2xl bg-blush p-8">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Good to Know
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                    <li>
                      We recommend booking colour services at least 1 week in
                      advance.
                    </li>
                    <li>
                      Walk-ins are always welcome for cuts and styling subject to
                      availability.
                    </li>
                    <li>
                      Patch tests must be completed 48 hours before any colour
                      appointment.
                    </li>
                  </ul>
                  <div className="mt-8 border-t border-rose/20 pt-6">
                    <p className="text-sm text-ink-muted">Prefer to call?</p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 inline-block font-display text-xl font-semibold text-rose transition-colors hover:text-rose-dark"
                    >
                      Ring us on {SITE.phone}
                    </a>
                  </div>
                </div>
              </AnimateInView>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
