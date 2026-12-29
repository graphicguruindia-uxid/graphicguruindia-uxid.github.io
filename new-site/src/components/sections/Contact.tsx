import { motion, type Variants, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Calendar } from 'lucide-react';
import { externalLinks } from '../../data/content';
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
  Ready to start your project? Tell me which CMS you run, the version, and roughly how many sites. I reply within 24 hours and provide an estimate within 48 hours.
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
  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
  <Mail className="text-brand-red" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Email</h3>
  <a href="mailto:ggindia@graphicguru.in" className="text-brand-slate-600 hover:text-brand-red transition-colors">
  ggindia@graphicguru.in
  </a>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
  <Phone className="text-brand-red" size={20} />
  </div>
  <div>
  <h3 className="font-semibold text-brand-slate-900 mb-1">Phone</h3>
  <p className="text-brand-slate-600">+91 98491 80563</p>
  </div>
  </div>

  <div className="flex items-start gap-4">
  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
  <MapPin className="text-brand-red" size={20} />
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

  {/* Booking Wizard */}
  <BookingWizard />
  </div>
  </div>
  </section>
  );
}
