import type {StaticImageData} from 'next/image';

import wordmarkArtImg from '@/src/assets/images/sameer_wordmark_art_1797094947355.jpg';
import personalPortraitImg from '@/public/assets/aistudio/Image_6b4452fd.jpeg';
import tryonWardrobeImg from '@/src/assets/images/tryon_wardrobe_1797094949454.jpg';
import roboticsLearningImg from '@/src/assets/images/robotics_learning_1797094949144.jpg';
import siddhiElectricalsImg from '@/src/assets/images/siddhi_electricals_1797094950553.jpg';
import pdfToolkitImg from '@/src/assets/images/pdf_toolkit_1797094949769.jpg';

export const PORTFOLIO_ASSETS = {
  wordmarkArt: wordmarkArtImg,
  personalPortrait: personalPortraitImg,
  tryonWardrobe: tryonWardrobeImg,
  roboticsLearning: roboticsLearningImg,
  siddhiElectricals: siddhiElectricalsImg,
  pdfToolkit: pdfToolkitImg,
};

export type ProjectCategory = 'Product' | 'Web' | 'Utility';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  featured: boolean;
  accent: 'sienna' | 'sage';
  image: StaticImageData;
  imageAlt: string;
  summary: string;
  highlights: string[];
  caseStudy: {
    role: string;
    context: string;
    challenge: string;
    approach: string;
    outcome: string;
    stack: string[];
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'tryon',
    index: '01',
    title: 'TRYON',
    subtitle: 'Virtual Wardrobe',
    year: '2026',
    category: 'Product',
    featured: true,
    accent: 'sienna',
    image: tryonWardrobeImg,
    imageAlt: 'TRYON Virtual Wardrobe Experience on a tablet beside folded linen garments',
    summary:
      'A personal virtual dressing room where you save your photo, organize a private wardrobe of outfits, and preview how clothes look together with a complete lookbook history.',
    highlights: ['Photo Try-On', 'Private Wardrobe', 'Lookbook History'],
    caseStudy: {
      role: 'Product Design & Full-Stack Engineering',
      context: 'Personal flagship product built in 2026 to make everyday outfit planning calm and tactile.',
      challenge:
        'Virtual try-on tools often feel cluttered with social feeds and noisy retail overlays, distracting users from evaluating their own wardrobe.',
      approach:
        'Designed a private-first wardrobe studio where saved portraits pair cleanly with categorized garments and an organized lookbook timeline.',
      outcome:
        'Delivered a responsive preview flow with persistent outfit history and quiet, daylight-toned visual framing.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Image Composition'],
    },
  },
  {
    id: 'robotics-learning-space',
    index: '02',
    title: 'Robotics Learning Space',
    subtitle: 'Home Revise',
    year: '2026',
    category: 'Product',
    featured: true,
    accent: 'sage',
    image: roboticsLearningImg,
    imageAlt: 'Robotics Learning Space student companion beside a robotic arm and practical manual',
    summary:
      'A calm student companion built during my internship at Home Revise—bringing practical manuals, instructional videos, and hands-on STEM experiments into one distraction-free place.',
    highlights: ['Practical Manuals', 'Guided Videos', 'STEM Companion'],
    caseStudy: {
      role: 'Software & IoT Developer Intern',
      context: 'Built during the Dec 2025 – Jun 2026 internship at Home Revise for school STEM labs.',
      challenge:
        'Students assembling hardware kits had to switch constantly between PDF manuals, scattered video links, and classroom notes.',
      approach:
        'Paired step-by-step practical manuals side by side with synchronized instructional videos and component checklists inside a calm reading layout.',
      outcome:
        'Reduced setup friction during guided lab sessions and unified classroom reference materials under a single student-friendly workspace.',
      stack: ['React', 'Next.js', 'IoT Kit Guides', 'Video Sync'],
    },
  },
  {
    id: 'siddhi-electricals',
    index: '03',
    title: 'Siddhi Electricals',
    subtitle: 'Client Website',
    year: '2025',
    category: 'Web',
    featured: false,
    accent: 'sienna',
    image: siddhiElectricalsImg,
    imageAlt: 'Siddhi Electricals business website on a laptop beside brass electrical switches',
    summary:
      'A clean, responsive business presence crafted to present electrical services, capabilities, and client inquiries without visual noise.',
    highlights: ['Service Showcase', 'Responsive Web', 'Inquiry Flow'],
    caseStudy: {
      role: 'Freelance Designer & Web Developer',
      context: 'Client website commissioned in 2025 to establish a trustworthy digital storefront.',
      challenge:
        'Industrial and electrical service sites are frequently overloaded with stock banners and hard-to-find contact details.',
      approach:
        'Structured clear service categories, project capabilities, and a straightforward client inquiry form with high mobile legibility.',
      outcome:
        'Gave the business a fast, clear web presence that communicates reliability on both desktop and mobile devices.',
      stack: ['Next.js', 'Tailwind CSS', 'Responsive UI', 'SEO'],
    },
  },
  {
    id: 'pdf-toolkit',
    index: '04',
    title: 'PDF Toolkit',
    subtitle: 'Document Studio',
    year: '2025',
    category: 'Utility',
    featured: false,
    accent: 'sage',
    image: pdfToolkitImg,
    imageAlt: 'PDF Toolkit document studio flat-lay with crisp ivory documents and tablet workspace',
    summary:
      'A distraction-free document studio uniting merge, split, compress, and organize workflows so everyday tasks finish in seconds.',
    highlights: ['Merge & Split', 'Compress', 'Client-Side Speed'],
    caseStudy: {
      role: 'Creator & Frontend Engineer',
      context: 'Built in 2025 as an everyday utility free from popups, watermarks, and ad clutter.',
      challenge:
        'Everyday PDF tools bury simple actions like splitting or merging pages behind confusing upsells and crowded menus.',
      approach:
        'Created a single-screen document workspace with clear page previews, drag-friendly ordering, and instant export feedback.',
      outcome:
        'Streamlined routine academic and office PDF tasks into a calm, fast workflow.',
      stack: ['TypeScript', 'React', 'PDF Processing', 'Clean UI'],
    },
  },
];

export interface CareerMilestone {
  index: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  current?: boolean;
}

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    index: '01',
    period: 'Dec 2025 — Jun 2026',
    role: 'Software & IoT Developer Intern',
    organization: 'Home Revise',
    description:
      'Building interactive learning spaces, practical manuals, and connected classroom tools for students.',
    current: true,
  },
  {
    index: '02',
    period: '2024 — 2026',
    role: 'Co-Head, Creatives Team',
    organization: 'ICON, K J Somaiya',
    description:
      'Led visual storytelling, event identity, and creative direction for the flagship annual festival.',
  },
  {
    index: '03',
    period: '2022 — 2023',
    role: 'Co-Head',
    organization: 'Iterationz, SIES College',
    description:
      'Co-organized student workshops, collaborative showcases, and community initiatives across campus.',
  },
];

export interface EducationEntry {
  period: string;
  score: string;
  degree: string;
  institution: string;
  highlight?: boolean;
}

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    period: '2024 — 2026',
    score: 'CGPA 8.11',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'K J Somaiya Institute of Management, Mumbai',
    highlight: true,
  },
  {
    period: '2021 — 2024',
    score: 'CGPA 7.22',
    degree: 'B.Sc. in Information Technology',
    institution: 'SIES College of Arts, Science & Commerce, University of Mumbai',
  },
];

export interface MarginaliaNote {
  id: string;
  title: string;
  date: string;
  body: string;
}

export const MARGINALIA_NOTES: MarginaliaNote[] = [
  {
    id: 'software-gets-out-of-the-way',
    title: 'Good software gets out of the way',
    date: 'Note 01',
    body: 'Speed and predictability beat decorative complexity every time. When someone opens a tool to convert a file or study a lesson, every extra click or loud banner breaks their flow. My favorite interfaces feel obvious on the very first visit.',
  },
  {
    id: 'bridging-hardware-and-web',
    title: 'What bridging hardware and the web taught me',
    date: 'Note 02',
    body: 'Working on IoT setups alongside web apps changes how you think about state and reliability. Sensors drop, networks lag, and physical kits don’t forgive vague error messages—it trains you to build clear feedback into every screen.',
  },
  {
    id: 'caring-about-the-last-ten-percent',
    title: 'Why the last ten percent matters most',
    date: 'Note 03',
    body: 'Whether directing festival visuals or polishing a React flow, the difference between forgettable and dependable lives in the quiet details: balanced spacing, thoughtful empty states, keyboard support, and copy that sounds like a real person.',
  },
];

export const RESUME_SKILLS = [
  {
    group: 'Frontend & Product UI',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Accessible Design Systems'],
  },
  {
    group: 'Backend & Tooling',
    items: ['Node.js', 'REST APIs', 'SQL & Data Modeling', 'Git & Workflow Automation'],
  },
  {
    group: 'Hardware & Creative',
    items: ['IoT Prototyping', 'STEM Lab Tooling', 'Editorial Direction', 'Visual Identity'],
  },
];
