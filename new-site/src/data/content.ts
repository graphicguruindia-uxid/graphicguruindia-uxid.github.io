// Content data for Graphic Guru India website

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const services: Service[] = [
  {
  id: 'booking-automation',
  title: 'Booking Agent Automation',
  description:
  'Intelligent, automated scheduling systems that handle client inquiries and meetings, freeing your team to focus on core business.',
  icon: 'calendar',
  },
  {
  id: 'branding',
  title: 'Brand Identity Design',
  description:
  'Complete brand identity systems including logo design, color palettes, typography, and brand guidelines that resonate with your target audience.',
  icon: 'palette',
  },
  {
  id: 'web-design',
  title: 'Web Design & Development',
  description:
  'Modern, responsive websites built with React and Tailwind CSS. From landing pages to complex web applications with smooth animations.',
  icon: 'monitor',
  },
  {
  id: 'ui-ux',
  title: 'UI/UX Design',
  description:
  'User-centered design that combines aesthetics with functionality. Wireframes, prototypes, and polished interfaces that convert visitors into customers.',
  icon: 'layout',
  },
  {
  id: 'motion',
  title: 'Motion Design',
  description:
  'Engaging animations and micro-interactions using Framer Motion that bring your digital products to life and enhance user experience.',
  icon: 'play',
  },
  {
  id: 'brand-guidelines',
  title: 'Brand Guidelines',
  description:
  'Comprehensive brand documentation that ensures consistency across all touchpoints, from digital to print materials.',
  icon: 'file-text',
  },
  {
  id: 'creative-strategy',
  title: 'Creative Strategy',
  description:
  'Strategic creative direction that aligns your visual identity with business goals and market positioning.',
  icon: 'target',
  },
];

export const portfolio: PortfolioItem[] = [
  {
  id: 'booking-agent',
  title: 'Client Call Booking Agent',
  description:
  'A flagship AI-powered automation platform that integrates with Zoho and Zoom to manage lead qualification and scheduling autonomously.',
  image: '/images/portfolio/booking-agent.jpg',
  tags: ['Automation', 'AI', 'SaaS', 'Zoho API'],
  },
  {
  id: 'project-1',
  title: 'Tech Startup Rebrand',
  description:
  'Complete brand overhaul for a Series A fintech startup, including new logo, brand guidelines, and marketing collateral.',
  image: '/images/portfolio/tech-startup.jpg',
  tags: ['Branding', 'Identity', 'Guidelines'],
  },
  {
  id: 'project-2',
  title: 'E-commerce Platform',
  description:
  'Full-stack e-commerce design and development with React, featuring product showcases and seamless checkout experience.',
  image: '/images/portfolio/ecommerce.jpg',
  tags: ['Web Design', 'Development', 'React'],
  },
  {
  id: 'project-3',
  title: 'Healthcare Dashboard',
  description:
  'Intuitive healthcare management dashboard with complex data visualization and accessibility-first design approach.',
  image: '/images/portfolio/healthcare.jpg',
  tags: ['UI/UX', 'Dashboard', 'Accessibility'],
  },
  {
  id: 'project-4',
  title: 'Restaurant Chain Identity',
  description:
  'Multi-location restaurant brand identity with menu design, signage, and digital presence across platforms.',
  image: '/images/portfolio/restaurant.jpg',
  tags: ['Branding', 'Print', 'Digital'],
  },
];

export const testimonials: Testimonial[] = [
  {
  id: 'testimonial-1',
  name: 'Sarah Johnson',
  role: 'CEO',
  company: 'TechVentures Inc.',
  quote:
  'Graphic Guru transformed our brand identity completely. The attention to detail and creative vision exceeded all our expectations.',
  rating: 5,
  },
  {
  id: 'testimonial-2',
  name: 'Michael Chen',
  role: 'Marketing Director',
  company: 'GrowthLab',
  quote:
  'The website they designed for us increased our conversion rate by 40%. Professional, responsive, and a pleasure to work with.',
  rating: 5,
  },
  {
  id: 'testimonial-3',
  name: 'Emily Rodriguez',
  role: 'Founder',
  company: 'EcoLiving',
  quote:
  'From concept to execution, the team delivered a brand identity that perfectly captures our sustainability mission. Highly recommended!',
  rating: 5,
  },
];

export const stats: Stat[] = [
  {
  id: 'stat-1',
  value: '150+',
  label: 'Projects Delivered',
  },
  {
  id: 'stat-2',
  value: '98%',
  label: 'Client Satisfaction',
  },
  {
  id: 'stat-3',
  value: '50+',
  label: 'Happy Clients',
  },
  {
  id: 'stat-4',
  value: '5+',
  label: 'Years Experience',
  },
];

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'CMS Check', href: '/cms-check.html' },
  { label: 'Contact', href: '#contact' },
];

export const externalLinks = {
  booking: 'https://cal.com/graphicguru-india-h7j0tt/30min',
  whatsapp: 'https://wa.me/919849180563',
};
