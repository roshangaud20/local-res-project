import { GUEST_QUOTES, RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function KitchenSection() {
  return (
    <section id="kitchen" className="py-20 sm:py-28 border-b border-line bg-surface/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Documentary Hearth Photograph */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-lg overflow-hidden border border-line bg-surface">
              <ResilientImage
                src={RESTAURANT_IMAGES.hearthKitchen}
                alt="Chefs cooking beside the brick wood-fired hearth oven at Alder & Salt with copper pans hanging overhead"
                caption="The open oak hearth at Alder & Salt"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Grounded Story & Sourcing Principles */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-sm font-medium text-pine mb-3">
                Our Kitchen · Buckman, Portland
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-6">
                Built around one brick oven and three neighborhood farms
              </h2>
              <div className="space-y-4 text-base text-ink-muted leading-relaxed">
                <p>
                  Alder &amp; Salt opened in 2021 with a simple routine: light the
                  seasoned white oak fire at noon, bake thirty loaves of naturally
                  fermented country sourdough, and cook whatever arrived from the
                  Willamette Valley that morning.
                </p>
                <p>
                  Chef Hannah Reyes and baker Devon Park keep the dining room
                  intentionally small—38 tables plus a ten-seat oak counter facing
                  the hearth—so weeknight dinners feel as unhurried as Sunday
                  brunch.
                </p>
              </div>
            </div>

            {/* Concrete Sourcing Facts (unboxed hairline-separated row) */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-line">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  36 hr
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Cold sourdough fermentation
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  40 mi
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Average farm-to-kitchen radius
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  10 seats
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Walk-in oak hearth counter
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Attributable Guest Notes Adjacent to Story */}
        <div className="mt-16 pt-12 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-10">
          {GUEST_QUOTES.map((entry) => (
            <figure key={entry.name} className="space-y-4">
              <blockquote className="font-display text-lg sm:text-xl text-ink leading-relaxed">
                “{entry.quote}”
              </blockquote>
              <figcaption className="text-sm text-ink-muted">
                <span className="font-medium text-ink">{entry.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{entry.role}</span>
                <span aria-hidden="true"> · </span>
                <span>{entry.organization}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
