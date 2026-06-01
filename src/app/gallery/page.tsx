"use client";

import { useState } from "react";
import AnimateInView from "@/components/AnimateInView";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import { GALLERY_FILTERS, GALLERY_ITEMS } from "@/lib/constants";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filtered =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <>
      <PageHero title="Our Work" />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Filters */}
          <AnimateInView className="mb-10 flex flex-wrap justify-center gap-2">
            {GALLERY_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-rose text-white shadow-soft"
                    : "bg-blush text-ink-muted hover:bg-blush-dark hover:text-ink"
                }`}
              >
                {filter}
              </button>
            ))}
          </AnimateInView>

          {/* Masonry grid */}
          <div className="columns-2 gap-4 md:columns-3 lg:gap-6">
            {filtered.map((item, i) => (
              <AnimateInView key={`${item.style}-${i}`} delay={(i % 6) * 0.05}>
                <div
                  className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} ${
                    i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"
                  }`}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/0 p-4 text-center transition-all duration-300 group-hover:bg-ink/40">
                    <p className="translate-y-4 font-display text-lg font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.style}
                    </p>
                    <p className="mt-1 translate-y-4 text-sm text-white/80 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.category}
                    </p>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>

          <AnimateInView className="mt-16 text-center">
            <p className="mb-6 text-lg text-ink-muted">
              Want a look like this? Book a free consultation
            </p>
            <Button href="/book">Book a Consultation</Button>
          </AnimateInView>
        </div>
      </section>
    </>
  );
}
