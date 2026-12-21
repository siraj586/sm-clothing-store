import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { registerScrollRefresh } from './scrollRefresh';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
registerScrollRefresh(() => ScrollTrigger.refresh());

// الحركات ما بتشتغل عند اللي مفعّل "تقليل الحركة" بجهازه
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export { gsap, ScrollTrigger, SplitText, useGSAP };
