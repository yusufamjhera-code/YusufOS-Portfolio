/* Fade Reveal Motion Preset
Motion ID: MOTION-002
Based on Chapter 9B.5
Purpose: Reveal new content naturally
*/

import { Variants } from 'framer-motion';

export const fadeReveal: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.25,
      ease: 'easeOut',
    },
  },
};

export const fadeSlideReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

// For reduced motion - instant crossfade
export const fadeInstant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

export default fadeReveal;