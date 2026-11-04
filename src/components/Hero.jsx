import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap';
import heroImg from '../assets/all products/new arrivals/photo-1556905055-8f358a7a47b2.jpeg';
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// الـ h1 بس بينقل حالة hidden/visible للحروف
const headlineVariants = {
  hidden: {},
  visible: {},
};

// كل حرف بيطلع من تحت القناع مع دوران خفيف
const charVariants = {
  hidden: { y: '110%', opacity: 0, rotate: 8 },
  visible: (delay) => ({
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const STEP = 0.035; // التأخير بين كل حرف والتاني

// سطر كامل: كل حرف لحاله داخل قناع overflow-hidden
const AnimatedLine = ({ text, startDelay = 0, className = '' }) => (
  <span className={`block overflow-hidden pb-1 ${className}`} aria-hidden="true">
    {text.split('').map((ch, i) => (
      <motion.span
        key={i}
        custom={startDelay + i * STEP}
        variants={charVariants}
        className="inline-block"
      >
        {ch === ' ' ? '\u00A0' : ch}
      </motion.span>
    ))}
  </span>
);

// ready: بتصير true بعد شاشة التحميل، حتى ما تخلص حركة الصورة وهي مخفية وراها
const Hero = ({ ready = true }) => {
  const imageWrapRef = useRef(null);
  const imageInView = useInView(imageWrapRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();

  // الصورة بتتحرك أبطأ من الصفحة وبتكبر شوي مع السكرول
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          'img',
          { scale: 1.08, yPercent: -6 },
          {
            scale: 1.2,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: imageWrapRef }
  );

  return (
    <section className="bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6 md:pt-24 md:pb-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* ===== Left: Text Side ===== */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center md:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-black/5 dark:bg-white/10 rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-widest">New Season 2026</span>
            </motion.div>

            {/* Headline — animated letter by letter */}
            <motion.h1
              variants={headlineVariants}
              aria-label="Life Style Collection MEN / WOMEN"
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-gray-900 dark:text-white mb-4"
            >
              <AnimatedLine text="Life Style" startDelay={0.1} />
              <AnimatedLine
                text="Collection"
                startDelay={0.45}
                className="text-gray-500 dark:text-gray-400"
              />
              <span className="relative inline-block">
                <AnimatedLine text="MEN / WOMEN" startDelay={0.9} />
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.9, duration: 0.6, ease: 'easeOut' }}
                  className="absolute bottom-1 left-0 right-0 h-1 bg-black dark:bg-white origin-left rounded-full"
                />
              </span>
            </motion.h1>

            {/* Sale tag */}
            <motion.div variants={itemVariants} className="inline-block bg-black dark:bg-white text-white dark:text-black px-5 py-2 text-sm font-bold mb-4 rounded-sm">
              SALE UP TO 30% OFF
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto md:mx-0 text-sm leading-relaxed mb-6">
              Free shipping on orders over $50. Discover the latest trends in fashion — curated styles for every season.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-8">
              <Link
                to="/all-products"
                className="whitespace-nowrap inline-flex items-center justify-center bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300"
              >
                Shop Now
              </Link>
              <Link
                to="/men"
                className="whitespace-nowrap inline-flex items-center justify-center border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-full font-semibold hover:border-black dark:hover:border-white transition-colors duration-300"
              >
                Men's Collection
              </Link>
              <Link
                to="/women"
                className="whitespace-nowrap inline-flex items-center justify-center border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-full font-semibold hover:border-black dark:hover:border-white transition-colors duration-300"
              >
                Women's Collection
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              {[
                { value: '500+', label: 'Products' },
                { value: '4.9★', label: 'Rating' },
                { value: '10K+', label: 'Customers' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Main image */}
          {/* الـ div الخارجي ثابت حتى نعرف إيمتى صار المكان ظاهر، والداخلي هو اللي بيتحرك */}
          <div ref={imageWrapRef}>
            <motion.div
              initial={reduceMotion ? false : { x: '100%', opacity: 0 }}
              animate={ready && imageInView ? { x: 0, opacity: 1 } : undefined}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                style={{ height: 500 }}
                src={heroImg}
                alt="Fashion collection"
                className="w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
