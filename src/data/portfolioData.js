// Centralized portfolio configuration & content for Sankaran.

export const personalInfo = {
  name: 'Sankaran',
  role: 'Frontend Web Developer & Aspiring Software Developer',
  location: 'Kannur, Kerala, India',
  availability: 'Available for Freelance Work',
  education: 'B.Com Finance, Kannur University',

  // Optional: place PDF at `public/Sankaran-Resume.pdf` and set `resumeUrl: '/Sankaran-Resume.pdf'`
  resumeUrl: '',

  email: 'sankxrdev@gmail.com',

  // WhatsApp number in international format without '+'
  whatsappNumber: '917012099077',
  whatsappMessage: "Hi Sankaran, I visited your portfolio and would like to discuss a web project.",

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Sankarxn',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sankr-dev/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/sankxr.dev?hvrq=c3FvcWxkeWprbGo2&utm_source=qr',
    },
  ],
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const servicesData = [
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    tag: 'Conversion',
    outcome: 'Focused single pages built to turn visitors into leads or bookings.',
    outputs: ['Conversion Layout', 'Mobile & Desktop UI', 'Lead Form / WhatsApp CTA'],
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Development',
    tag: 'Personal Brand',
    outcome: 'Minimal, custom portfolios that showcase your work and build instant trust.',
    outputs: ['Custom Design System', 'Project Showcase', 'Fast Static Hosting'],
  },
  {
    id: 'speed-optimization',
    title: 'Website Speed Optimization',
    tag: 'Performance',
    outcome: 'Faster load times and smoother mobile performance for existing sites.',
    outputs: ['Image & Asset Compression', 'Render Cleanup', 'Core Web Vitals Tuning'],
  },
  {
    id: 'bug-fixing',
    title: 'HTML & CSS Bug Fixing',
    tag: 'Quick Fixes',
    outcome: 'Clean fixes for broken layouts, spacing glitches, and cross-device issues.',
    outputs: ['Responsive Alignment', 'Cross-Browser Fixes', 'Clean Maintainable CSS'],
  },
  {
    id: 'domain-hosting',
    title: 'Domain & Hosting Assistance',
    tag: 'Launch',
    outcome: 'Complete domain, DNS, SSL, and live deployment setup with zero hassle.',
    outputs: ['Domain & DNS Setup', 'SSL Security', 'Live Deployment'],
  },
];

// Easy to expand: append additional project objects to this array anytime.
export const projectsData = [
  {
    id: 'resorthub',
    featured: true,
    badge: 'Featured MERN App',
    title: 'ResortHub',
    subtitle: 'Resort Booking & Room Management Platform',
    description:
      'Full-stack MERN web app built for guests to search resorts, check room availability, and book stays—backed by a structured management API.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST API'],
    highlights: [
      'Room search, availability check, and booking flow',
      'Node.js & Express REST API connected to MongoDB',
      'Responsive React interface for desktop and mobile',
    ],
    // Replace empty strings with live URLs when ready
    liveDemoUrl: '',
    githubUrl: '',
  },
];

export const skillsData = [
  {
    id: 'html5',
    name: 'HTML5',
    role: 'Semantic Markup & Accessibility',
    category: 'Frontend Core',
  },
  {
    id: 'css3',
    name: 'CSS3',
    role: 'Modern Layouts, Grid & Animations',
    category: 'Styling & UI',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    role: 'Interactive Logic & ES6+ Patterns',
    category: 'Language',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    role: 'Rapid Responsive Component Systems',
    category: 'UI Framework',
  },
  {
    id: 'react',
    name: 'React',
    role: 'Modular Single-Page Applications',
    category: 'Frontend Library',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    role: 'Server-Side JavaScript Runtime',
    category: 'Backend',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    role: 'RESTful APIs & Middleware Routing',
    category: 'Backend Framework',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    role: 'Flexible Document Data Modeling',
    category: 'Database',
  },
];

export const timelineData = [
  {
    id: 'internship',
    period: 'Industry Experience',
    type: 'Experience',
    title: 'Web Development Internship',
    organization: 'Practical Web Development Training',
    description:
      'Completed a hands-on web development internship focused on translating UI concepts into responsive web pages, resolving HTML/CSS layout issues, and building real-world frontend workflows with clean, structured code.',
    highlights: ['Responsive Frontend Implementation', 'UI Bug Resolution', 'Structured Development Workflow'],
  },
  {
    id: 'learning',
    period: 'Ongoing Journey',
    type: 'Continuous Growth',
    title: 'Full-Stack MERN & Modern Frontend Practice',
    organization: 'Self-Directed Engineering & Project Builds',
    description:
      'Continuously sharpening my craft across React, modern CSS, JavaScript, and the MERN stack—building full-stack projects like ResortHub, studying UI/UX conversion principles, and adopting clean software engineering practices.',
    highlights: ['MERN Architecture', 'Performance & SEO Best Practices', 'Conversion-Focused UI'],
  },
  {
    id: 'education',
    period: 'Academic Foundation',
    type: 'Education',
    title: 'B.Com Finance',
    organization: 'Kannur University, Kerala',
    description:
      'Built a strong analytical foundation in commerce, financial reasoning, and business operations—giving me a practical perspective on what makes a business website trustworthy, clear, and commercially effective.',
    highlights: ['Business & Finance Perspective', 'Analytical Problem Solving', 'Structured Communication'],
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discuss Your Requirements',
    description:
      'We start with a friendly conversation about your business, audience, goals, and timeline so we align on what success looks like.',
  },
  {
    step: '02',
    title: 'Plan and Design',
    description:
      'I map out the page structure, content flow, and visual direction—ensuring every section serves a clear purpose before coding begins.',
  },
  {
    step: '03',
    title: 'Develop and Test',
    description:
      'Your site is built with clean, responsive code and tested thoroughly across mobile, tablet, and desktop views for speed and polish.',
  },
  {
    step: '04',
    title: 'Launch and Support',
    description:
      'I help connect your domain, configure hosting, verify the live deployment, and stay available for post-launch assistance.',
  },
];

export const faqData = [
  {
    question: 'What web development services do you offer in Kannur and Kerala?',
    answer:
      'I provide affordable Landing Page Development, Personal Portfolio Development, Website Speed Optimization, HTML & CSS Bug Fixing, and Domain & Hosting Assistance—along with MERN web applications.',
  },
  {
    question: 'What technologies do you use to build websites and web apps?',
    answer:
      'I build responsive frontends with HTML5, CSS3, JavaScript, Bootstrap, and React, and full-stack applications like ResortHub using MongoDB, Express.js, React, Node.js, and REST APIs.',
  },
  {
    question: 'Can you fix layout bugs or optimize website speed in Kerala?',
    answer:
      'Yes. I handle HTML & CSS bug fixing for broken layouts, spacing glitches, and cross-device issues, as well as website speed optimization through image compression, render cleanup, and Core Web Vitals tuning.',
  },
  {
    question: 'Do you assist with domain, DNS, SSL, and live hosting setup?',
    answer:
      'Yes. Through Domain & Hosting Assistance, I handle domain and DNS configuration, SSL security setup, and live production deployment so your website launches without technical friction.',
  },
  {
    question: 'How does your 4-step freelance workflow work?',
    answer:
      'Every project follows four steps: discussing your requirements, planning and designing the layout, developing and testing across devices, and launching with post-launch support. You can start directly on WhatsApp or by email.',
  },
  {
    question: 'Where are you based, and do you work with clients outside Kannur?',
    answer:
      'I am a freelance web developer based in Kannur, Kerala—with a B.Com Finance degree from Kannur University and web development internship experience—working with local businesses in Kannur, clients across Kerala, and remote teams worldwide.',
  },
];
