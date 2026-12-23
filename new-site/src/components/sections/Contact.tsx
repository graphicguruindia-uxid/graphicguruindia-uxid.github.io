import { motion, type Variants, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Calendar } from 'lucide-react';
import { externalLinks } from '../../data/content';

const springTransition = {
  type: 'spring',
  stiffness: 70,
  damping: 14,
  mass: 1,
} as const;

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
  opacity: 1,
  y: 0,
  transition: springTransition,
  },
};

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps: any = prefersReducedMotion
  ? { initial: false }
  : { initial: 'initial', whileInView: 'animate' };
  return (
  <section id="contact" className="py-20 bg-brand-slate-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center mb-16">
  <motion.h2
  className="text-3xl sm:text-4xl font-bold text-brand-slate-900 mb-4"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  Get in Touch
  </motion.h2>
  <motion.p
  className="text-lg text-brand-slate-600 max-w-2xl mx-auto"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  Ready to start your project? Let's discuss how we can help bring your vision to life — from creative design to intelligent automation.
  </motion.p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
  {/* Contact Info */}
  <motion.div
  className="space-y-6"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <Mail className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Email</h3>
  <p className="text-brand-slate-600">hello@graphicguruindia.com</p>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <Phone className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Phone</h3>
  <p className="text-brand-slate-600">+91 98491 80563</p>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <MapPin className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Location</h3>
  <p className="text-brand-slate-600">Serving clients globally from Hyderabad</p>
  </div>
  </div>

  <div className="pt-4 flex flex-col sm:flex-row gap-4">
  <a
  href={externalLinks.booking}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 bg-brand-amber-500 text-white px-6 py-3 rounded-lg hover:bg-brand-amber-600 transition-colors duration-200 font-medium"
  >
  <Calendar size={18} />
  Book a 30-Min Call
  </a>
  <a
  href={externalLinks.whatsapp}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 border-2 border-brand-slate-300 text-brand-slate-700 px-6 py-3 rounded-lg hover:border-brand-amber-500 hover:text-brand-amber-500 transition-colors duration-200 font-medium"
  >
  <MessageSquare size={18} />
  Message on WhatsApp
  </a>
  </div>
  </motion.div>

  {/* Contact Form */}
  <motion.form
  className="space-y-4"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  action="https://formspree.io/f/mqkrvkky"
  method="POST"
  >
  <div>
  <label htmlFor="name" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Name
  </label>
  <input
  type="text"
  id="name"
  name="name"
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors bg-white"
  placeholder="Your name"
  />
  </div>

  <div>
  <label htmlFor="email" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Email
  </label>
  <input
  type="email"
  id="email"
  name="email"
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors bg-white"
  placeholder="you@company.com"
  />
  </div>

  <div>
  <label htmlFor="message" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Message
  </label>
  <textarea
  id="message"
  name="message"
  rows={4}
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors bg-white"
  placeholder="Tell us about your project"
  />
  </div>

  <button
  type="submit"
  className="w-full bg-brand-slate-900 text-white py-3 rounded-lg font-medium hover:bg-brand-slate-800 transition-colors duration-200"
  >
  Send Message
  </button>
  </motion.form>
  </div>
  </div>
  </section>
  );
}
import BookingWizard from './BookingWizard';
import BookingWizard from './BookingWizard';

const springTransition = {
  type: 'spring',
  stiffness: 70,
  damping: 14,
  mass: 1,
} as const;

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
  opacity: 1,
  y: 0,
  transition: springTransition,
  },
};

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps: any = prefersReducedMotion
    ? { initial: false }
    : { initial: 'initial', whileInView: 'animate' };
  return (
  <section id="contact" className="py-20 bg-brand-slate-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center mb-16">
  <motion.h2
  className="text-3xl sm:text-4xl font-bold text-brand-slate-900 mb-4"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  Get in Touch
  </motion.h2>
  <motion.p
  className="text-lg text-brand-slate-600 max-w-2xl mx-auto"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  Ready to start your project? Let's discuss how we can help bring your vision to life — from creative design to intelligent automation.
  </motion.p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
  {/* Contact Info */}
  <motion.div
  className="space-y-6"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  >
  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <Mail className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Email</h3>
  <a href="mailto:ggindia@graphicguru.in" className="text-brand-slate-600 hover:text-brand-amber-500 transition-colors">
  ggindia@graphicguru.in
  </a>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <Phone className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Phone</h3>
  <p className="text-brand-slate-600">Hyderabad, India</p>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
  <MapPin className="text-brand-amber-600" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Location</h3>
  <p className="text-brand-slate-600">Serving clients globally from Hyderabad</p>
  </div>
  </div>

  <div className="pt-4 flex flex-col sm:flex-row gap-4">
  <a
  href={externalLinks.booking}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 bg-brand-amber-500 text-white px-6 py-3 rounded-lg hover:bg-brand-amber-600 transition-colors duration-200 font-medium"
  >
  <Calendar size={18} />
  Book a 30-Min Call
  </a>
  <a
  href={externalLinks.whatsapp}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 border-2 border-brand-slate-300 text-brand-slate-700 px-6 py-3 rounded-lg hover:border-brand-amber-500 hover:text-brand-amber-500 transition-colors duration-200 font-medium"
  >
  <MessageSquare size={18} />
  Message on WhatsApp
  </a>
  </div>
  </motion.div>

  {/* Contact Form */}
  <BookingWizard />

  {/* Contact Form (legacy) */}
  <motion.form
  className="space-y-4"
  {...motionProps}
  viewport={{ once: true }}
  variants={fadeInUp}
  action="https://formspree.io/f/mqkrvkky"
  method="POST"
  >
  <div>
  <label htmlFor="name" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Name
  </label>
  <input
  type="text"
  id="name"
  name="name"
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors bg-white"
  placeholder="Your name"
  />
  </div>

  <div>
  <label htmlFor="email" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Email
  </label>
  <input
  type="email"
  id="email"
  name="email"
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors bg-white"
  placeholder="your@email.com"
  />
  </div>

  <div>
  <label htmlFor="message" className="block text-sm font-medium text-brand-slate-900 mb-1">
  Message
  </label>
  <textarea
  id="message"
  name="message"
  rows={5}
  required
  className="w-full px-4 py-2 border border-brand-slate-200 rounded-lg focus:ring-2 focus:ring-brand-amber-500 focus:border-brand-amber-500 outline-none transition-colors resize-none bg-white"
  placeholder="Tell us about your project..."
  />
  </div>

  <button
  type="submit"
  className="w-full bg-brand-amber-500 text-white px-6 py-3 rounded-lg hover:bg-brand-amber-600 transition-colors duration-200 font-medium"
  >
  Send Message
  </button>
  </motion.form>
  </div>
  </div>
  </section>
  );
}
