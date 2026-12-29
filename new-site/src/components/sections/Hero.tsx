import { motion, type Variants, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { externalLinks } from '../../data/content';

const springTransition = {
  type: 'spring',
  stiffness: 80,
  damping: 15,
  mass: 1,
} as const;

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
};

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps: any = prefersReducedMotion
    ? { initial: false }
    : { initial: 'initial', animate: 'animate' };

  return (
  <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-slate-50 via-white to-brand-amber-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <motion.div
  className="text-center"
  variants={staggerContainer}
  {...motionProps}
  >
  <motion.h1
  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-slate-900 mb-6"
  variants={fadeInUp}
  >
  Creative Design & Intelligent Automation
  <br />
  <span className="text-brand-amber-500">Based in Hyderabad</span>
  </motion.h1>

  <motion.p
  className="text-lg sm:text-xl text-brand-slate-600 max-w-3xl mx-auto mb-8"
  variants={fadeInUp}
  >
  We craft brand identities, web experiences, and AI-powered automation tools that help businesses stand out. From concept to execution, we bring your vision to life with precision and artistry.
  </motion.p>

  <motion.div
  className="flex flex-col sm:flex-row items-center justify-center gap-4"
  variants={fadeInUp}
  >
  <a
    href={externalLinks.booking}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Book a discovery call"
    className="inline-flex items-center gap-2 bg-brand-amber-500 text-white px-6 py-3 rounded-lg hover:bg-brand-amber-600 transition-colors duration-200 font-medium"
  >
    Book a Call
    <Calendar size={18} />
  </a>
  <a
    href="#portfolio"
    aria-label="View our portfolio"
    className="inline-flex items-center gap-2 border-2 border-brand-slate-300 text-brand-slate-700 px-6 py-3 rounded-lg hover:border-brand-amber-500 hover:text-brand-amber-500 transition-colors duration-200 font-medium"
  >
    View Our Work
    <ArrowRight size={18} />
  </a>
  </motion.div>
  </motion.div>
  </div>
  </section>
  );
}
