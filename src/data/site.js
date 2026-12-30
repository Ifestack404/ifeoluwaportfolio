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
  availability: 'Available for new projects · Lagos, Nigeria (GMT+1)',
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
  { path: '/team', label: 'Team' },
  { path: '/services', label: 'Services' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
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
  team: {
    title: `Team | ${brand.name}`,
    description:
      'Meet the IFE STACK team — Olaniran Oluwafemi (FemiSaint), full-stack developer and AI engineer building websites, web and mobile apps, and AI automations that create real business value.',
  },
  services: {
    title: `Services | ${brand.name}`,
    description:
      'Business websites, landing pages, e-commerce, AI automation, chatbots and workflow integrations — professional web development and AI automation services.',
  },
  projects: {
    title: `Portfolio | ${brand.name}`,
    description:
      'Review live demos and personal projects I designed and developed — then hire with a clear picture of the standard.',
  },
  skills: {
    title: `Skills | ${brand.name}`,
    description:
      'React, Supabase, Paystack/Korapay, AI tools and automation — the stack behind IFE STACK builds, grouped by what it does for your project.',
  },
  contact: {
    title: `Contact | ${brand.name}`,
    description: 'Start your project today. Get a quote for your business website or online store.',
  },
}

export const stats = [
  { value: '7', label: 'Live demos to review' },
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
    title: 'AI Automation',
    description:
      'AI chatbots, WhatsApp and email auto-replies with lead capture, booking, invoice and CRM workflows, content automation and API integrations (OpenAI, Zapier, Make, n8n) that save your team hours every week.',
    icon: '✦',
    link: { to: '/projects#stackchat-ai', label: 'See StackChat AI proof →' },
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
]

export const skillCategories = [
  {
    id: 'build',
    icon: '🚀',
    title: 'Build Products Fast',
    description: 'MVPs, web apps and websites that look premium on any screen.',
    tools: ['React', 'Vite', 'JavaScript', 'HTML & CSS', 'Responsive UI'],
    includes: [
      'Landing pages that turn visitors into enquiries',
      'Dashboards and product interfaces people understand fast',
      'Mobile-first layouts tested on real phones',
      'Clean handover — you keep the source code',
    ],
    proof: 'CineStream and Maison D\'Or concept demos, live to click through.',
  },
  {
    id: 'backend',
    icon: '🗄️',
    title: 'Backend & Data',
    description: 'Accounts, databases and storage behind your product.',
    tools: ['Supabase', 'Postgres', 'Auth', 'Storage', 'REST APIs'],
    includes: [
      'User accounts, login and protected pages',
      'Databases for products, bookings, orders and content',
      'File and image uploads that just work',
      'Admin views so you can manage your own data',
    ],
    proof: 'Supabase in my current build stack, deployed on Vercel.',
  },
  {
    id: 'payments',
    icon: '💳',
    title: 'Payments & Integrations',
    description: 'Get paid online and connect the tools you already use.',
    tools: ['Paystack', 'Korapay', 'Webhooks', 'WhatsApp', 'Forms'],
    includes: [
      'Card and transfer checkout for Nigerian customers',
      'Payment confirmation handled properly, not just a button',
      'Forms that land in your email or WhatsApp',
      'Third-party APIs connected to your product',
    ],
    proof: 'Paystack checkout with bank transfer and USSD, live in StackFit.',
  },
  {
    id: 'ai',
    icon: '🤖',
    title: 'AI & Automation',
    description: 'AI features and workflows that save you hours every week.',
    tools: ['OpenAI APIs', 'Chatbots', 'WhatsApp', 'Zapier / Make / n8n', 'Webhooks'],
    includes: [
      'Chatbots that answer customers from your own content',
      'WhatsApp/email auto-replies, lead capture and CRM follow-ups',
      'Booking, invoice and content workflows connected by API',
      'AI-assisted building for faster, cheaper MVPs',
      'Deployment and updates handled end to end',
    ],
    proof: 'StackChat AI — chatbot demo with lead capture and WhatsApp handoff.',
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

export const team = [
  {
    name: 'Olaniran Oluwafemi',
    alias: 'Also Olaniran Femi / FemiSaint',
    role: 'Full-Stack Developer · AI Engineer',
    photo: '/team/femi.svg',
    portfolioUrl: 'https://www.femisaint.online/',
    bio: [
      "I'm Olaniran Oluwafemi (also Olaniran Femi / FemiSaint) — a full-stack developer and AI engineer building software that creates real business value.",
      'I use AI as a force multiplier to design, develop, and ship websites, web applications, mobile apps, game-related experiences, interactive configurators, and AI automations — not demos that die in a sandbox.',
      'Clients hire me when they need someone who can own product thinking and engineering: clear architecture, fast iteration, and interfaces that feel intentional.',
      "Outside client work, I'm the founder of Zumelia (Meet. Collaborate. Earn.) — my own social product. You'll see it in my projects; this portfolio is mainly about what I can build for you.",
    ],
  },
]
