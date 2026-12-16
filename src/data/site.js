// Edit this file with your real info, projects, and links.

export const brand = {
  name: 'IFE STACK',
  tagline: 'AI Builder & Web Developer',
  description:
    'Custom websites and digital experiences built from scratch for ambitious brands worldwide. Fast, modern, and designed to help your business grow.',
}

export const profile = {
  name: 'IFE STACK',
  role: 'AI Builder & Web Developer',
  headline: 'I build fast, modern websites',
  headlineAccent: 'that help businesses grow.',
  bio: `I design, build, and launch custom websites for businesses that need to look credible online and turn visitors into clients.`,
  about: {
    headline: 'A developer who treats your website like a business asset',
    lead:
      'I am IFE STACK — an AI builder and web developer building custom websites and MVPs for founders, brands, and clients who need more than a template.',
    story: [
      'I handle design, development, and launch in one place. That means a clear process, a professional result, and a site that works on every device — without handing your project between three different people.',
      'Every website is coded from scratch for your brand. You get regular updates, a realistic timeline, and the finished source files when we go live.',
    ],
  },
  email: 'ifestack404@gmail.com',
  phone: '08055246808',
  location: 'Available for remote work worldwide',
  availability: 'Open for new projects',
  fiverrUrl: '',
  social: {
    github: 'https://github.com/Ifestack404',
    linkedin: 'https://www.linkedin.com/in/ifeoluwa-stack-300545445',
    twitter: 'https://x.com/Ogunromila9299',
    facebook: 'https://www.facebook.com/profile.php?id=61591598579306',
    whatsapp: 'https://wa.me/2348055246808',
  },
}

export const navLinks = [
  { path: '/', label: 'Home', end: true },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
]

export const pageMeta = {
  home: {
    title: `${brand.name} | AI Builder & Web Developer`,
    description: brand.description,
  },
  about: {
    title: `About | ${brand.name}`,
    description: `Meet the developer behind ${brand.name} — custom websites, a clear process, and work you can review before you hire.`,
  },
  services: {
    title: `Services | ${brand.name}`,
    description:
      'Business websites, landing pages, e-commerce, and redesigns — professional web development services.',
  },
  projects: {
    title: `Portfolio | ${brand.name}`,
    description:
      'Review live demos and personal projects I designed and developed — then hire with a clear picture of the standard.',
  },
  contact: {
    title: `Contact | ${brand.name}`,
    description: 'Start your project today. Get a quote for your business website or online store.',
  },
}

export const stats = [
  { value: '3', label: 'Live demos to review' },
  { value: '2–4 wks', label: 'Typical turnaround' },
  { value: '24 hrs', label: 'Usual reply time' },
]

export const services = [
  {
    title: 'Business Websites',
    description:
      'Professional sites for brands, startups, and local businesses — built to convert visitors into customers.',
    icon: '◆',
  },
  {
    title: 'Landing Pages',
    description:
      'Focused single-page sites for campaigns, product launches, and lead generation with clear calls to action.',
    icon: '◇',
  },
  {
    title: 'E-Commerce & Stores',
    description:
      'Online shops with product catalogs, carts, and checkout flows tailored to your products.',
    icon: '▣',
  },
  {
    title: 'Redesign & Updates',
    description:
      'Refresh outdated sites with modern design, better performance, and mobile-first layouts.',
    icon: '↻',
  },
]

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'business', label: 'Business' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'landing', label: 'Landing Pages' },
]

/**
 * PROJECTS — Add every website you built so buyers can click and visit them.
 *
 * websiteUrl  → Your live site link (must start with https://)
 * image       → Optional screenshot in /public/projects/ e.g. '/projects/nova.png'
 * client      → Optional client or business name
 * featured    → true = shows on the home page
 * githubUrl   → Optional code repo, or null to hide
 */
export const projects = [
  {
    id: 1,
    title: 'CineStream',
    category: 'landing',
    client: 'Concept demo',
    description: 'Streaming-style browsing interface with genres and watchlists.',
    tech: ['React', 'CSS', 'JavaScript'],
    websiteUrl: 'https://cinestream-1a4a.vercel.app/',
    githubUrl: null,
    featured: true,
    accent: '#e50914',
  },
  {
    id: 2,
    title: "Maison D'Or",
    category: 'ecommerce',
    client: 'Concept demo',
    description: 'Elegant jewellery storefront concept with a premium product showcase.',
    tech: ['React', 'CSS', 'JavaScript'],
    websiteUrl: 'https://friend-finder-delta.vercel.app/',
    githubUrl: null,
    featured: true,
    accent: '#c9a227',
  },
  {
    id: 3,
    title: 'DonAI Cinematic Story',
    category: 'business',
    client: 'Personal project',
    description: 'Cinematic storytelling website with immersive visuals and motion.',
    tech: ['React', 'CSS', 'JavaScript'],
    websiteUrl: 'https://donai-cinematic-story.vercel.app/',
    githubUrl: null,
    featured: true,
    accent: '#22c55e',
  },
]

export const skills = [
  'HTML5 & Semantic Markup',
  'CSS3 & Responsive Design',
  'JavaScript (ES6+)',
  'React',
  'Vite / Modern Tooling',
  'Git & Version Control',
  'Performance Optimization',
  'SEO Basics',
  'UI/UX Principles',
  'Cross-Browser Testing',
  'Supabase',
  'Vercel Deployment',
  'Paystack / Korapay Integration',
]

export const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We discuss your goals, audience, and what success looks like for your site.',
  },
  {
    step: '02',
    title: 'Design & Plan',
    description: 'I outline structure, pages, and visual direction before writing code.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'I build your site with clean code, responsive layouts, and fast load times.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'After testing and your approval, we go live. Revisions and support included.',
  },
]

export const testimonials = []

export const whyHire = [
  'Built from scratch — no bloated templates',
  'Mobile-first, tested on real devices',
  'Clear timelines and regular updates',
  'Source code handed over to you',
]

export const portraitSrc = '/6051107654890884924%20(1).jpg'
