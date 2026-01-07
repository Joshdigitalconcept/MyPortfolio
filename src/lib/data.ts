import {
  Smartphone,
  ServerCog,
  Palette,
  BotMessageSquare,
  GitGraph,
  Code2,
} from 'lucide-react';
import { FlutterIcon, KotlinIcon, FirebaseIcon } from '@/components/icons';

export const personalData = {
    name: "Fasinu Joshua",
    brandName: "Josh Digital Concept",
    role: "Mobile App Developer",
    location: "Nigeria",
    socials: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "fasinujoshua@example.com",
    },
};

export const skills = [
  {
    name: 'Flutter',
    level: 95,
    icon: FlutterIcon,
    description: 'Building cross-platform apps with expressive UI.',
  },
  {
    name: 'Android (Kotlin)',
    level: 90,
    icon: KotlinIcon,
    description: 'Developing native Android apps with modern practices.',
  },
  {
    name: 'Firebase',
    level: 95,
    icon: FirebaseIcon,
    description: 'Leveraging BaaS for auth, database, and functions.',
  },
  {
    name: 'UI/UX Implementation',
    level: 85,
    icon: Palette,
    description: 'Translating complex designs into pixel-perfect code.',
  },
  {
    name: 'API Integration',
    level: 80,
    icon: Code2,
    description: 'Connecting apps to RESTful and GraphQL APIs.',
  },
  {
    name: 'Chatbot Development',
    level: 75,
    icon: BotMessageSquare,
    description: 'Integrating conversational AI for user engagement.',
  },
  {
    name: 'Git & Version Control',
    level: 90,
    icon: GitGraph,
    description: 'Managing codebases with Git, GitHub, and GitLab.',
  },
  {
    name: 'Native iOS',
    level: 60,
    icon: Smartphone,
    description: 'Basic experience with Swift and SwiftUI development.',
  },
];

export const projects = [
  {
    id: 'amanda-food-bank',
    title: 'Amanda Food Bank App',
    description: 'A comprehensive platform connecting buyers, sellers, and riders for a seamless food ordering and delivery experience.',
    techStack: ['Flutter', 'Firebase', 'Maps API'],
    features: ['Real-time order tracking', 'In-app chat', 'Multi-role user system (Buyer, Seller, Rider)'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'chatbot-solutions',
    title: 'Custom Chatbot Solutions',
    description: 'Developed and deployed AI-powered chatbots for educational institutions and organizations to automate inquiries and support.',
    techStack: ['Dialogflow', 'Kotlin', 'Node.js'],
    features: ['Natural Language Processing', '24/7 automated support', 'Integration with existing systems'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'mobile-ordering-app',
    title: 'Mobile Ordering App',
    description: 'A white-label mobile ordering application for restaurants, enabling customers to order ahead for pickup or delivery.',
    techStack: ['Flutter', 'Firebase', 'Stripe'],
    features: ['Customizable menu', 'Secure payment processing', 'Order history and reordering'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'business-utility-app',
    title: 'Business Utility App',
    description: 'An internal tool for a logistics company to manage fleet, track shipments, and generate reports on the go.',
    techStack: ['Kotlin', 'Firebase', 'Google Maps'],
    features: ['Driver location tracking', 'Shipment status updates', 'PDF report generation'],
    links: {
      github: '#',
      live: '#',
    },
  },
];

export const experiences = [
    {
        title: "Freelance Mobile Developer",
        company: "Self-Employed",
        date: "2022 - Present",
        description: "Partnered with startups and businesses to build and launch mobile applications from scratch. Managed end-to-end development cycles, from UI/UX implementation to backend integration and app store deployment."
    },
    {
        title: "Android Developer",
        company: "Tech Solutions Inc.",
        date: "2021 - 2022",
        description: "Contributed to the development of a large-scale logistics application using Kotlin. Focused on improving performance, implementing new features, and maintaining code quality in a collaborative team environment."
    },
    {
        title: "Started Learning Development",
        company: "Personal Journey",
        date: "2020",
        description: "Began my journey into software development, focusing initially on native Android with Java and quickly transitioning to Kotlin and Flutter. Built numerous personal projects to solidify my skills."
    }
];

export const testimonials = [
  {
    name: 'Jane Doe',
    role: 'Founder, Foodie Co.',
    feedback: 'Josh is a phenomenal developer. He took our vision for a mobile ordering app and turned it into a reality faster than we thought possible. His expertise in Firebase is a game-changer.',
    imageId: 'testimonial-1',
  },
  {
    name: 'John Smith',
    role: 'CTO, EduTech',
    feedback: 'The chatbot solution Josh built for us has significantly reduced our support team\'s workload. He was professional, communicative, and delivered a high-quality product.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Sam Wilson',
    role: 'Project Manager, Logistics Pro',
    feedback: 'Working with Josh was a pleasure. He is a true problem-solver and his attention to detail in the UI was impressive. Our utility app has streamlined our operations significantly.',
    imageId: 'testimonial-3',
  },
];
