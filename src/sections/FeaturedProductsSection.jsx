import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';
import ProductPackMockup from '../components/ProductPackMockup';
import MobileCarousel from '../components/MobileCarousel';
import { CornerWheatArt } from '../components/BotanicalDecor';
import { FEATURED_PRODUCTS, PRODUCT_CATEGORIES } from '../data/productsData';

gsap.registerPlugin(ScrollTrigger);

function ProductCard({ product, onEnquire, compact = false }) {
  return (
    <article
      className={`group h-full flex flex-col rounded-2xl bg-oat/75 border border-pine/15 shadow-card transition-all duration-300 md:hover:-translate-y-1.5 md:hover:rotate-[-0.5deg] md:hover:shadow-card-hover md:hover:border-wheat/70 touch-press ${
        compact ? 'p-4 xl:p-5' : 'p-5 sm:p-6'
      }`}
    >
      {/* Top row: Category + Optional Badge */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-leaf">
          {product.categoryLabel}
        </span>
        {product.badge && (
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              product.badge === 'New'
                ? 'bg-chilli text-cream'
                : 'bg-pine text-wheat'
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Pack SVG Mockup Stage */}
      <div
        className={`relative rounded-xl bg-cream border border-pine/10 flex items-center justify-center p-3 overflow-hidden ${
          compact ? 'h-36 xl:h-44' : 'h-48 sm:h-52'
        }`}
      >
        <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-out md:group-hover:scale-105">
          <ProductPackMockup
            type={product.mockupType}
            name={product.name}
            category={product.categoryLabel}
            accentColor={product.accentColor}
            packSize={product.packSizes[0]}
          />
        </div>
        <span className="absolute bottom-1.5 right-2 text-[9px] uppercase tracking-[0.12em] text-soil-muted/65 font-medium">
          {product.placeholderTag}
        </span>
      </div>

      {/* Product Copy — All details fully visible */}
      <div className="mt-3.5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif text-lg xl:text-xl font-semibold text-pine leading-snug">
            {product.name}
          </h3>
          <p className="mt-1.5 text-xs xl:text-[13px] text-soil-muted leading-relaxed">
            {product.description}
          </p>

          {/* Pack Sizes */}
          <div className="mt-3">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-pine/65 mb-1">
              Pack Sizes (Editable)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.packSizes.map((size) => (
                <span
                  key={size}
                  className="px-2 py-0.5 rounded-md bg-cream border border-pine/15 text-[11px] font-medium text-soil"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onEnquire(product)}
          className="mt-4 w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-full bg-wheat text-pine font-semibold text-sm hover:bg-wheat-soft transition-colors"
        >
          Enquire
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}

export default function FeaturedProductsSection({
  activeCategory,
  onSelectCategory,
  onOpenQuote,
}) {
  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const filteredProducts =
    activeCategory === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.categoryId === activeCategory);

  // Pinned horizontal scroll on desktop when showing >= 4 products
  const usePinnedHorizontal = isDesktop && filteredProducts.length >= 4;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !usePinnedHorizontal || !pinSectionRef.current || !trackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      if (getDistance() <= 0) return;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: () => `+=${getDistance() * 1.1}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, pinSectionRef);

    return () => ctx.revert();
  }, [usePinnedHorizontal, activeCategory]);

  const handleEnquire = (product) => {
    onOpenQuote({
      enquiryType: 'Product Enquiry',
      productName: product.name,
    });
  };

  return (
    <section
      id="featured-products"
      ref={pinSectionRef}
      className={`relative bg-cream overflow-hidden ${
        usePinnedHorizontal
          ? 'min-h-[100svh] flex flex-col justify-center pt-20 pb-8'
          : 'py-16 sm:py-20'
      }`}
    >
      <CornerWheatArt className="absolute top-6 right-4 w-56 h-56 text-pine" />

      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Header Row — compact on desktop pinned view so full card details fit inside viewport */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-3 ${
            usePinnedHorizontal ? 'mb-4 xl:mb-5' : 'mb-7 sm:mb-9'
          }`}
        >
          <div>
            <p className="eyebrow-label text-leaf mb-1.5">Featured Range</p>
            <RevealHeading
              as="h2"
              lines={['Packaged for Freshness,', 'Ready for Shelf & Bulk']}
              className={`font-serif font-semibold text-pine ${
                usePinnedHorizontal
                  ? 'text-2xl lg:text-3xl xl:text-4xl leading-tight'
                  : 'heading-section'
              }`}
            />
          </div>
          <p className="text-xs sm:text-sm text-soil-muted max-w-md leading-relaxed">
            Editable showcase SKUs from{' '}
            <code className="text-xs bg-oat px-1.5 py-0.5 rounded text-pine">
              productsData.js
            </code>
            .
            {usePinnedHorizontal
              ? ' Scroll down to glide through the full range.'
              : ' Swipe to explore pack formats.'}
          </p>
        </div>

        {/* Horizontally Scrollable Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter featured products by category"
          className={`flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 ${
            usePinnedHorizontal ? 'mb-4' : 'mb-6'
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
              activeCategory === 'all'
                ? 'bg-pine text-cream'
                : 'bg-oat text-pine/80 hover:bg-oat-dark'
            }`}
          >
            All Products
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-pine text-cream'
                  : 'bg-oat text-pine/80 hover:bg-oat-dark'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Desktop Pinned Horizontal Track OR Mobile/Filtered Carousel */}
        {usePinnedHorizontal ? (
          <div className="overflow-visible pt-1">
            <div
              ref={trackRef}
              className="flex gap-5 xl:gap-6 w-max will-change-transform pr-12"
            >
              {filteredProducts.map((product) => (
                <div key={product.id} className="w-[330px] xl:w-[360px] shrink-0">
                  <ProductCard
                    product={product}
                    onEnquire={handleEnquire}
                    compact
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <MobileCarousel
            ariaLabel="Featured Products"
            desktopGridClass="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
            cardWidthClass="w-[85%] sm:w-[70%]"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={handleEnquire}
              />
            ))}
          </MobileCarousel>
        )}
      </div>
    </section>
  );
}
