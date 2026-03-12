import {
  Instagram,
  Twitter,
  Facebook,
  PlusCircle,
  ShieldCheck,
  Smartphone,
  Wallet,
  Cat,
  FileText,
  Zap,
  Code2,
  Server,
  Workflow,
} from 'lucide-react';

export const links = [
  { name: 'Browse', href: '/browse' },
  { name: 'Report', href: '/add-item' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy', href: '/privacy' },
];

export const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Facebook, label: 'Facebook' },
];

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Browse', href: '/browse' },
  { name: 'Report', href: '/add-item' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const categories = [
  {
    name: 'Pets',
    icon: Cat,
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50 text-orange-600',
  },
  {
    name: 'Wallets',
    icon: Wallet,
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50 text-blue-600',
  },
  {
    name: 'Electronics',
    icon: Smartphone,
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50 text-indigo-600',
  },
  {
    name: 'Documents',
    icon: FileText,
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50 text-emerald-600',
  },
];

export const steps = [
  {
    title: 'Report Item',
    desc: 'Add item details and upload images. Our system automatically handles location using geolocation.',
    icon: PlusCircle,
    tag: 'Step 01',
  },
  {
    title: 'Nearby Discovery',
    desc: 'View lost and found items around you using our geolocation-based matching algorithm.',
    icon: Zap,
    tag: 'Step 02',
  },
  {
    title: 'Safe Recovery',
    desc: 'Connect securely with the finder or owner and complete a safe item handover.',
    icon: ShieldCheck,
    tag: 'Step 03',
  },
];

export const teamMembers = [
  {
    name: 'Akshra',
    role: 'Team Leader',
    email: 'akshradang@gmail.com',
    discord: 'https://discord.com/channels/@iakshra_22',
    github: 'https://github.com/iakshra22',
    linkedin: 'https://www.linkedin.com/in/akshra-dang-aa0648321/',
    class: 'B.Tech CSE 2nd Year',
    isLeader: true,
  },
  {
    name: 'Arshpreet Kour',
    role: 'Team Member',
    email: 'arshp2010@gmail.com',
    discord: 'https://discord.com/channels/@arsh.preet.kour',
    github: 'https://github.com/arshpreetkour',
    linkedin: 'https://www.linkedin.com/in/arshpreet-kour-a8473a349/',
    class: 'B.Tech CSE 2nd Year',
    isLeader: false,
  },
  {
    name: 'Satveer Kaur',
    role: 'Team Member',
    email: 'satveerk2006@gmail.com',
    discord: 'https://discord.com/channels/@satveerk31',
    github: 'https://github.com/Satveerk31',
    linkedin: 'https://www.linkedin.com/in/satveer-kaur-723152333/',
    class: 'B.Tech CSE 2nd Year',
    isLeader: false,
  },
  {
    name: 'Sharanpreet Kaur',
    role: 'Team Member',
    email: 'Sharnpreetdhillon88888@gmail.com',
    discord: 'https://discord.com/channels/@sharanpreetkaur_48',
    github: 'https://github.com/sharanpreetkaur48',
    linkedin: 'https://www.linkedin.com/in/sharanpreet-kaur-1a00a037a/',
    class: 'B.Tech CSE 1st Year',
    isLeader: false,
  },
];

export const techStack = [
  {
    category: 'Frontend (Client)',
    icon: Code2,
    items: [
      'React (v19)',
      'Vite',
      'Tailwind CSS (v4)',
      'DaisyUI',
      'GSAP',
      'Lucide React',
      'Axios',
      'React Router DOM (v7)',
      'React Hot Toast',
    ],
  },
  {
    category: 'Backend (Server)',
    icon: Server,
    items: [
      'Node.js',
      'Express.js (v5)',
      'MongoDB',
      'Mongoose ODM',
      'Resend (Email Service)',
    ],
  },
  {
    category: 'Security & Auth',
    icon: ShieldCheck,
    items: [
      'Passport.js (Google OAuth 2.0)',
      'JSON Web Token (JWT)',
      'Bcrypt (Hashing)',
    ],
  },
  {
    category: 'Infrastructure',
    icon: Workflow,
    items: [
      'Cloudinary (Storage)',
      'pnpm',
      'Concurrently',
      'ESLint',
      'Prettier',
    ],
  },
];
