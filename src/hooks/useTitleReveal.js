import { gsap, MOTION_OK, SplitText, useGSAP } from '../lib/gsap';

// كل قسم إله حركة مختلفة حتى ما تنعاد نفس الحركة بكل الصفحة
const VARIANTS = {
  rise: { type: 'words', target: 'words', mask: 'words', from: { yPercent: 110 }, stagger: 0.12 },
  letters: { type: 'chars', target: 'chars', from: { opacity: 0.08 }, stagger: 0.05 },
  drift: { type: 'words', target: 'words', from: { opacity: 0, x: -32 }, stagger: 0.1 },
};

// الحركة مربوطة بالسكرول: بتمشي مع النزول وبترجع مع الطلوع
export const useTitleReveal = (ref, variant) => {
  useGSAP(
    () => {
      const { type, target, mask, from, stagger } = VARIANTS[variant];
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        SplitText.create(ref.current, {
          type,
          mask,
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self[target], {
              ...from,
              stagger,
              ease: 'none',
              scrollTrigger: {
                trigger: ref.current,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.6,
              },
            }),
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [variant] }
  );
};
