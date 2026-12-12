import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { MenuSection } from './components/MenuSection';
import { KitchenSection } from './components/KitchenSection';
import { ContactSection } from './components/ContactSection';
import { ResilientImage } from './components/ResilientImage';
import {
  ContactTopic,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
} from './data/restaurantData';

export default function App() {
  const [contactTopic, setContactTopic] = useState<ContactTopic>('General Inquiry');
  const [prefilledDishNote, setPrefilledDishNote] = useState('');
  const [formRequestKey, setFormRequestKey] = useState(0);

  const scrollToContactWithTopic = (topic: ContactTopic, dishName?: string) => {
    setContactTopic(topic);
    setFormRequestKey((prev) => prev + 1);
    if (dishName) {
      setPrefilledDishNote(dishName);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        onBookTable={() => scrollToContactWithTopic('Table Reservation')}
      />

      <main className="flex-1">
        {/* Hero Section: Balanced 2-Column Editorial Split */}
        <section className="border-b border-line">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-pine mb-4">
                  {RESTAURANT_INFO.neighborhood}
                </p>

                <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] font-semibold tracking-tight leading-[1.08] text-ink">
                  Wood-fired seasonal plates for the neighborhood table.
                </h1>

                <p className="mt-6 text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                  Naturally fermented sourdough, Pacific Northwest fish, and local
                  farm vegetables roasted over seasoned white oak—served Tuesday
                  through Sunday on Maple Street.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <span>Explore the Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToContactWithTopic('Table Reservation')}
                    className="min-h-[44px] py-2 text-sm font-medium text-ink hover:text-pine underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine rounded-sm"
                  >
                    Request a Table
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-lg overflow-hidden border border-line bg-surface">
                  <ResilientImage
                    src={RESTAURANT_IMAGES.heroTable}
                    alt="Sunlit oak bistro table at Alder & Salt set with wood-fired sourdough, whipped herb butter, seasonal greens, and handmade stoneware"
                    caption="Afternoon table at Alder & Salt"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width Practical Essentials Strip Below Hero Split */}
            <div className="mt-12 lg:mt-16 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
              <div>
                <p className="text-xs text-ink-subtle mb-1">Dinner Service</p>
                <p className="font-medium text-ink tabular-nums">
                  Tue – Sun · From 5:00 PM
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle mb-1">Weekend Brunch</p>
                <p className="font-medium text-ink tabular-nums">
                  Sat – Sun · 10:00 AM – 2:30 PM
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle mb-1">Location</p>
                <p className="font-medium text-ink">
                  {RESTAURANT_INFO.streetAddress}, Portland
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle mb-1">Host Desk</p>
                <a
                  href="tel:5035550148"
                  className="font-medium text-ink hover:text-pine tabular-nums underline-offset-4 hover:underline"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        <MenuSection
          onAskAllergies={(dishName) =>
            scrollToContactWithTopic('Allergies & Menu', dishName)
          }
        />

        <KitchenSection />

        <ContactSection
          selectedTopic={contactTopic}
          onTopicChange={setContactTopic}
          prefilledDishNote={prefilledDishNote}
          formRequestKey={formRequestKey}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-line bg-surface/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <a
              href="#top"
              className="font-display text-lg font-semibold text-ink tracking-tight"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="text-sm text-ink-muted">
              {RESTAURANT_INFO.streetAddress} · {RESTAURANT_INFO.cityStateZip} ·{' '}
              <span className="tabular-nums">{RESTAURANT_INFO.phone}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-muted">
            <a href="#menu" className="hover:text-ink transition-colors duration-150">
              Menu
            </a>
            <a href="#kitchen" className="hover:text-ink transition-colors duration-150">
              Our Kitchen
            </a>
            <a href="#hours" className="hover:text-ink transition-colors duration-150">
              Hours
            </a>
            <a href="#contact" className="hover:text-ink transition-colors duration-150">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-subtle">
            <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.</p>
            <p>Walk-in counter seating available every evening.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
