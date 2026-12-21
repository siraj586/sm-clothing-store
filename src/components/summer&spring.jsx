import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap';

import { allImages } from '../utils/catalog';

const CATALOG = '../assets/all products';

// كل كرت بيدلّ على منتج حقيقي بالكتالوج، فالكبسة بتاخد عصفحة المنتج نفسو
const looks = [
  { id: `${CATALOG}/men/shirt/type 1/shirt-navy-linen.jpg`, tag: 'BESTSELLER', wide: true },
  { id: `${CATALOG}/men/t-shirt/type 1/tshirt-black.jpg`, tag: 'NEW' },
  { id: `${CATALOG}/women/w-shortes/denim-shorts.webp`, tag: 'SUMMER' },
  { id: `${CATALOG}/men/shirt/type 2/shirt-blue-linen.jpg`, tag: 'NEW', wide: true },
  { id: `${CATALOG}/men/shirt/type 3/shirt-beige-linen.jpg`, tag: 'SUMMER' },
  { id: `${CATALOG}/women/w-jeans/ripped-jeans.webp`, tag: 'TRENDING' },
];

const items = looks
  .map((look) => ({ ...look, product: allImages.find((img) => img.id === look.id) }))
  .filter((item) => item.product);

// كاميل للتاغ المهم، والباقي كحلي/أبيض متل باقي الموقع
const tagColors = {
  BESTSELLER: 'bg-accent text-black',
  NEW: 'bg-white text-black',
  SUMMER: 'bg-black text-white',
  TRENDING: 'bg-black text-white',
};

// التثبيت بس على الشاشات الكبيرة، والباقي بيضل تمرير عادي باللمس
const PIN_GALLERY = `(min-width: 768px) and (min-height: 640px) and ${MOTION_OK}`;

const SummerSpring = () => {
  const sectionRef = useRef(null);
  const scrollerRef = useRef(null);
  const trackRef = useRef(null);
  const pinRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const reveal = {
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.6,
          },
        };
        gsap.from('[data-title="spring"]', { xPercent: -30, opacity: 0, ...reveal });
        gsap.from('[data-title="summer"]', { xPercent: 30, opacity: 0, ...reveal });
        gsap.from('[data-title="intro"]', { y: 24, opacity: 0, ...reveal });
      });

      mm.add(PIN_GALLERY, () => {
        const distance = () => trackRef.current.offsetWidth - document.documentElement.clientWidth;
        const navHeight = () => document.querySelector('nav')?.offsetHeight ?? 0;

        gsap.set(scrollerRef.current, { overflowX: 'hidden', scrollSnapType: 'none' });

        const tween = gsap.to(trackRef.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: () => `top ${navHeight()}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        pinRef.current = { tween, distance };

        return () => {
          pinRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // مستخدم الكيبورد: لما يوصل لكرت خارج الشاشة منمشي السكرول لعنده
  const showFocusedCard = (e) => {
    const pin = pinRef.current;
    if (!pin || !e.currentTarget.matches(':focus-visible')) return;
    const { start, end } = pin.tween.scrollTrigger;
    const progress = gsap.utils.clamp(0, 1, e.currentTarget.offsetLeft / pin.distance());
    scrollerRef.current.scrollLeft = 0;
    window.scrollTo({ top: start + (end - start) * progress, behavior: 'instant' });
    ScrollTrigger.update();
  };

  return (
    <section
      ref={sectionRef}
      className="
        bg-gray-100 dark:bg-gray-950
        text-gray-900 dark:text-white
        py-16 md:py-10 overflow-hidden transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.4em] text-gray-400 dark:text-gray-500 uppercase mb-3">
              Limited Drop · 2026
            </p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-none text-gray-900 dark:text-white">
              <span data-title="spring" className="block">SPRING /</span>
              <span data-title="summer" className="block text-gray-400 dark:text-gray-500">SUMMER</span>
            </h2>
          </div>

          <div data-title="intro" className="md:text-right max-w-sm">
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">
              Fresh colors, lightweight fabrics and modern silhouettes — built for the warm season ahead.
            </p>
            <Link
              to="/all-products"
              className="
                inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-full
                border border-gray-900 dark:border-white
                text-gray-900 dark:text-white
                hover:bg-gray-900 hover:text-white
                dark:hover:bg-white dark:hover:text-black
                transition-all duration-300
              "
            >
              Shop the Collection <span>→</span>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 dark:bg-gray-800 mb-6" />
      </div>

      {/* Gallery */}
      <div ref={scrollerRef} className="overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        <div
          ref={trackRef}
          data-gallery-track
          className="flex w-max gap-3 px-4 sm:px-6 lg:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {items.map(({ product, tag, wide }) => (
            <Link
              key={product.id}
              to={`/product/${encodeURIComponent(product.id)}`}
              onFocus={showFocusedCard}
              aria-label={`${product.name}, $${product.price}`}
              className={`
                relative block flex-shrink-0 overflow-hidden group rounded-xl snap-center
                w-[72vw] h-80
                ${wide ? 'md:w-[34rem]' : 'md:w-[24rem]'}
                md:h-[calc(100vh-28rem)] md:min-h-[16rem] md:max-h-[38rem]
              `}
            >
              {/* Image */}
              <img
                src={product.src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay — lighter in light mode */}
              <div className="absolute inset-0 bg-black/10 dark:bg-black/20 group-hover:bg-black/40 transition-all duration-300" />

              {/* Tag */}
              <span className={`absolute top-3 left-3 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full ${tagColors[tag]}`}>
                {tag}
              </span>

              {/* Label: دايمًا ظاهر على الموبايل، وعند المرور على الديسكتوب */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:translate-y-2 md:group-hover:translate-y-0 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-all duration-300">
                <p className="text-white font-bold text-sm tracking-wide">{product.name}</p>
                <p className="text-gray-200 text-xs mt-0.5">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 px-4 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-widest text-gray-400 dark:text-gray-500 uppercase"
      >
        {['Free Shipping over $50', 'New Drops Weekly', 'Easy Returns'].map((t) => (
          <span key={t} className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600 inline-block" />
            {t}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default SummerSpring;
