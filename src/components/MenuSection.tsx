import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  DietaryTag,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onAskAllergies: (dishName?: string) => void;
}

const DIETARY_FILTERS: Array<'All' | DietaryTag> = [
  'All',
  'Vegetarian',
  'Gluten-Free',
];

function formatPrice(amount: number): string {
  return `$${amount.toFixed(0)}`;
}

export function MenuSection({ onAskAllergies }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [selectedDietary, setSelectedDietary] = useState<'All' | DietaryTag>('All');
  const [expandedDishId, setExpandedDishId] = useState<string | null>(null);

  const featuredDishes = useMemo(
    () => MENU_ITEMS.filter((item) => Boolean(item.featuredImage)),
    []
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      const dietaryMatch =
        selectedDietary === 'All' || item.dietary.includes(selectedDietary);
      return categoryMatch && dietaryMatch;
    });
  }, [selectedCategory, selectedDietary]);

  const groupedByCategory = useMemo(() => {
    const categoriesToRender: MenuCategory[] =
      selectedCategory === 'All'
        ? ['Starters', 'Mains', 'Sides', 'Desserts & Drinks']
        : [selectedCategory];

    return categoriesToRender
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  const toggleDishDetails = (id: string) => {
    setExpandedDishId((current) => (current === id ? null : id));
  };

  return (
    <section id="menu" className="py-20 sm:py-28 border-b border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-line">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-pine mb-3">
              Seasonal Menu · Updated Weekly
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              From the oak hearth &amp; local harvest
            </h2>
          </div>
          <p className="text-base text-ink-muted max-w-md leading-relaxed">
            Every dish is cooked to order over seasoned white oak. Let our kitchen
            know about any food allergies and we will gladly adapt plates.
          </p>
        </div>

        {/* Signature Featured Plates (3-column uniform photo grid) */}
        <div className="pt-12 pb-16">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="text-xl font-semibold text-ink">Kitchen Signatures</h3>
            <span className="text-sm text-ink-subtle">Three evening favorites</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <article
                key={dish.id}
                className="group bg-white border border-line rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <ResilientImage
                    src={dish.featuredImage!}
                    alt={dish.imageAlt || dish.name}
                    caption={dish.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-ink-subtle mb-2">
                      <span>{dish.category}</span>
                      {dish.dietary.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{dish.dietary.join(' · ')}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-lg font-semibold text-ink leading-snug">
                        {dish.name}
                      </h4>
                      <span className="text-base font-semibold text-ink tabular-nums shrink-0">
                        {formatPrice(dish.price)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Filter Controls for Full Menu Board */}
        <div className="pt-4 pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            role="tablist"
            aria-label="Filter menu by course"
            className="flex items-center gap-1 p-1 bg-surface rounded-lg overflow-x-auto"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                    isActive
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div
              role="group"
              aria-label="Filter menu by dietary preference"
              className="flex items-center gap-1 p-1 bg-surface rounded-lg"
            >
              {DIETARY_FILTERS.map((diet) => {
                const isActive = selectedDietary === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedDietary(diet)}
                    className={`min-h-[40px] px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                      isActive
                        ? 'bg-pine text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {diet === 'All' ? 'All Diets' : diet}
                  </button>
                );
              })}
            </div>

            <span className="text-sm text-ink-subtle tabular-nums whitespace-nowrap">
              {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </span>
          </div>
        </div>

        {/* Full Editorial Menu Board */}
        {groupedByCategory.length === 0 ? (
          <div className="py-16 px-6 bg-surface rounded-lg text-center">
            <p className="font-display text-xl text-ink mb-2">
              No dishes match that filter combination
            </p>
            <p className="text-sm text-ink-muted mb-6">
              Try clearing your dietary or course filter to view the full seasonal menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedDietary('All');
              }}
              className="min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {groupedByCategory.map((group) => (
              <div key={group.category}>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-ink/15 mb-2">
                  <h3 className="text-2xl font-semibold text-ink">
                    {group.category}
                  </h3>
                  <span className="text-xs text-ink-subtle tabular-nums">
                    {group.items.length} {group.items.length === 1 ? 'selection' : 'selections'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                  {group.items.map((item) => {
                    const isExpanded = expandedDishId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="py-5 border-b border-line flex flex-col justify-between"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDishDetails(item.id)}
                          aria-expanded={isExpanded}
                          className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine rounded-sm"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-display text-lg font-medium text-ink group-hover:text-pine transition-colors duration-150">
                              {item.name}
                            </span>
                            <span className="text-base font-semibold text-ink tabular-nums shrink-0">
                              {formatPrice(item.price)}
                            </span>
                          </div>

                          <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                            {item.description}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-ink-subtle">
                            <span>
                              {item.dietary.length > 0
                                ? item.dietary.join(' · ')
                                : 'Prepared to order'}
                            </span>
                            <span className="inline-flex items-center gap-1 text-pine font-medium whitespace-nowrap shrink-0">
                              <span>{isExpanded ? 'Hide note' : 'Kitchen note'}</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-line/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-ink-muted bg-surface/60 px-4 py-3 rounded-md">
                            <p className="leading-relaxed">{item.pairingNote}</p>
                            <button
                              type="button"
                              onClick={() => onAskAllergies(item.name)}
                              className="text-xs font-medium text-pine hover:text-pine-dark underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                            >
                              Ask about allergies
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quiet Menu Footnote */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-ink-muted">
          <p>
            20% gratuity is added to parties of six or more. All bread is fermented
            and baked in-house daily.
          </p>
          <button
            type="button"
            onClick={() => onAskAllergies()}
            className="text-sm font-medium text-pine hover:text-pine-dark underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            Questions about dietary needs? Message our kitchen
          </button>
        </div>
      </div>
    </section>
  );
}
