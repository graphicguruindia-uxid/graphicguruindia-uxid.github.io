import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      mass: 1,
    },
  },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function Hero() {
  return (
  <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-amber-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <motion.div
  className="text-center"
  variants={staggerContainer}
  initial="initial"
  animate="animate"
  >
  <motion.h1
  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6"
  variants={fadeInUp}
  >
  Creative Design Studio
  <br />
  <span className="text-amber-500">Based in Hyderabad</span>
  </motion.h1>

  <motion.p
  className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-8"
  variants={fadeInUp}
  >
  We craft brand identities, web experiences, and creative solutions that help businesses stand out. From concept to execution, we bring your vision to life with precision and artistry.
  </motion.p>

  <motion.div
  className="flex flex-col sm:flex-row items-center justify-center gap-4"
  variants={fadeInUp}
  >
  <a
    href="#portfolio"
    aria-label="View our portfolio"
    className="inline-flex items-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors duration-200 font-medium"
  >
    View Our Work
    <ArrowRight size={18} />
  </a>
  <a
    href="#contact"
    aria-label="Contact us"
    className="inline-flex items-center gap-2 border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-lg hover:border-amber-500 hover:text-amber-500 transition-colors duration-200 font-medium"
  >
    Get in Touch
  </a>
  </motion.div>
  </motion.div>
  </div>
  </section>
  );
}
