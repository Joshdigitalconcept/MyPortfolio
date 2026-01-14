
import {
  Smartphone,
  ServerCog,
  Palette,
  BotMessageSquare,
  GitGraph,
  Code2,
  Brush,
  Globe,
  BrainCircuit,
  Wand2,
  Sparkles,
  Layers,
  Component,
  TrendingUp,
  Search,
  Layout,
  TestTube,
  Rocket,
} from 'lucide-react';
import type { SVGProps } from 'react';

// Custom SVG Icons for Web Dev
function ReactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5"/>
      <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="currentColor" strokeWidth="1.5"/>
      <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5"/>
      <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function NextjsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.42 16.35c.18-.3.33-.53.33-.84s-.1-.53-.33-.84l-3.32-5.32h-1.87v6.84h1.87v-2.52l3.32 2.68zM9.54 9.19c-.33 0-.6-.1-.8-.28-.2-.18-.3-.4-.3-.69s.1-.5.3-.68c.2-.18.47-.28.8-.28s.6.1.8.28c.2.18.3.4.3.68s-.1.51-.3.69c-.2.18-.5.28-.8.28zm.05 7.16v-5.8h-1.88v5.8h1.88z" fill="currentColor"/>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
    </svg>
  );
}

export const personalData = {
    name: "Fasinu Joshua",
    brandName: "Josh Digital Concept",
    role: "Digital Product Specialist",
    location: "Nigeria",
    socials: {
        github: "https://github.com/Joshdigitalconcept",
        linkedin: "https://www.linkedin.com/in/fasinujoshua",
        email: "fasinujoshua0@gmail.com",
        whatsapp: "+2347070228581",
    },
};

export const services = [
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description: "I build high-performance, cross-platform and native mobile apps with stunning UI and robust functionality to meet your business needs.",
    hero: {
      headline: "Mobile apps built for performance, scale, and real users.",
      who: "For startups, businesses, and entrepreneurs who need a powerful mobile presence.",
      problem: "You have a great idea for an app but need a technical partner to build it from scratch, ensuring it’s fast, reliable, and user-friendly."
    },
    offerings: [
      "Cross-Platform Development (iOS & Android)",
      "Native Android Development",
      "UI/UX Implementation and Prototyping",
      "Firebase Backend Integration",
      "API Integration",
      "App Store Deployment & Maintenance"
    ],
    tools: ["Flutter", "Kotlin", "Firebase", "SwiftUI", "Git"],
    relatedProjectIds: ['amanda-food-bank', 'calculator-app', 'web-dev-academy'],
    whyMe: [
        "Full-stack mobile expertise from UI to backend.",
        "Focus on clean architecture for scalable and maintainable code.",
        "Experience deploying and managing apps on both Google Play and Apple App Store."
    ]
  },
  {
    title: "Website Development",
    icon: Globe,
    description: "I create modern, responsive, and conversion-focused websites using the latest technologies like React and Next.js for a seamless user experience.",
    hero: {
        headline: "Websites that are fast, beautiful, and built to convert.",
        who: "For businesses and brands looking to establish a strong online presence and drive growth.",
        problem: "Your current website is outdated, slow, or not converting visitors into customers. You need a modern, high-performance site that looks professional and achieves business goals."
    },
    offerings: [
        "Modern Frontend Development",
        "Full-Stack Web Applications",
        "Responsive Design for All Devices",
        "CMS Integration (e.g., Sanity, Strapi)",
        "SEO Optimization",
        "Performance Tuning"
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Firebase"],
    relatedProjectIds: ['stay-nest', 'tj-favour-global', 'jodams-optician'],
    whyMe: [
        "Expertise in the modern React ecosystem, especially Next.js for server-rendered performance.",
        "A keen eye for design and user experience.",
        "Focus on web vitals and SEO to ensure your site gets seen and performs well."
    ]
  },
  {
    title: "AI & Chatbot Development",
    icon: BotMessageSquare,
    description: "I develop intelligent, AI-powered chatbots to automate customer support, streamline workflows, and enhance user engagement.",
    hero: {
        headline: "Intelligent AI chatbots that work 24/7 for your business.",
        who: "For businesses looking to automate customer service, generate leads, and improve user engagement.",
        problem: "Your team is overwhelmed with repetitive inquiries, and you're missing out on leads outside of business hours. You need an automated solution that provides instant, helpful responses."
    },
    offerings: [
        "Custom Chatbot Development",
        "AI-Powered Customer Support Agents",
        "Lead Generation Bots",
        "Integration with Messaging Platforms (WhatsApp, Messenger, Telegram)",
        "Backend Integration for Dynamic Responses",
        "Natural Language Processing (NLP)"
    ],
    tools: ["Dialogflow", "Botpress", "Snatchbot", "Chatling", "Zoho Sales IQ", "Genkit / LLMs"],
    relatedProjectIds: ['treasure-bot', 'learn-academia-bot', 'bokku-mart-bot', 'dowen-college-bot', 'rainbow-college-bot', 'tj-favour-bot', 'riddles-bot'],
    whyMe: [
        "Ability to build chatbots that do more than just answer questions—they can perform actions.",
        "Experience in creating natural, context-aware conversational flows.",
        "Focus on creating a seamless handoff to human agents when necessary."
    ]
  },
  {
    title: "Graphics & Brand Design",
    icon: Brush,
    description: "From logos and flyers to complete brand identities, I craft visually compelling designs that tell your story and resonate with your audience.",
    hero: {
        headline: "Brand identities that are memorable, professional, and tell your story.",
        who: "For new startups and existing businesses that need to define or refresh their visual identity.",
        problem: "Your brand looks inconsistent or unprofessional, failing to connect with your target audience. You need a cohesive brand identity that builds trust and recognition."
    },
    offerings: [
        "Logo Design & Brand Guidelines",
        "UI/UX Concepts & Mockups",
        "Marketing Collateral (Flyers, Banners, Posters)",
        "Social Media Graphics & Templates",
        "Pitch Deck Design"
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Corel Draw", "Canva"],
    relatedProjectIds: ['startup-branding'],
    whyMe: [
        "A unique blend of design sense and technical knowledge.",
        "I design with implementation in mind, ensuring visuals translate perfectly to digital products.",
        "Focus on creating timeless, versatile brand assets."
    ]
  },
  {
    title: "Prompt Engineering",
    icon: Wand2,
    description: "I leverage advanced AI prompting techniques to create powerful text, image, and automation workflows, unlocking new creative possibilities.",
    hero: {
        headline: "Harnessing the power of AI with expert prompt engineering.",
        who: "For businesses and creators who want to integrate cutting-edge AI into their content and workflows.",
        problem: "You're struggling to get consistent, high-quality results from generative AI tools. You need an expert to create reliable prompts and workflows that deliver predictable outcomes."
    },
    offerings: [
        "Custom Prompt Development",
        "AI Image Generation Workflows",
        "Automated Content Creation",
        "Fine-tuning AI outputs for brand voice",
        "Building AI-powered features into applications"
    ],
    tools: ["Genkit", "LLMs (Gemini, GPT)", "Midjourney", "Automation Scripts", "ChatGPT", "Claude", "Grok", "Google AI Studio"],
    relatedProjectIds: ['ai-image-workflow'],
    whyMe: [
        "Deep understanding of how different AI models interpret prompts.",
        "Ability to create complex, multi-step prompts for sophisticated tasks.",
        "Focus on creating practical, repeatable AI workflows that save time and resources."
    ]
  },
   {
    title: "Full-Cycle Deployment",
    icon: ServerCog,
    description: "I manage the entire product lifecycle, from initial idea and design to development, deployment, and ongoing maintenance.",
    hero: {
        headline: "From a simple idea to a fully deployed product.",
        who: "For founders and businesses who need a single, reliable partner to own the entire product journey.",
        problem: "You have a vision but struggle to manage multiple freelancers or agencies for design, development, and deployment. You need one person who can see the big picture and handle every step."
    },
    offerings: [
        "Product Strategy & Scoping",
        "UI/UX Design & Prototyping",
        "Full-Stack Development (Mobile & Web)",
        "Cloud Deployment & Configuration (Firebase, Vercel)",
        "CI/CD Pipeline Setup",
        "Ongoing Maintenance & Support"
    ],
    tools: ["Git", "Firebase", "Vercel", "GitHub Actions", "Jira"],
    relatedProjectIds: ['amanda-food-bank', 'stay-nest'],
     whyMe: [
        "A holistic, product-first mindset.",
        "Reduces communication overhead and ensures a cohesive final product.",
        "Accountability and ownership from start to finish."
    ]
  },
];

export const processSteps = [
    { icon: Search, title: "Discover", description: "We start by understanding your vision, goals, and target audience to define the project scope." },
    { icon: Layout, title: "Design", description: "I create wireframes, mockups, and prototypes to visualize the user experience and interface." },
    { icon: Code2, title: "Build", description: "I write clean, efficient, and scalable code, bringing the designs to life with robust functionality." },
    { icon: TestTube, title: "Test", description: "Rigorous testing is conducted to ensure the product is bug-free, performant, and user-friendly." },
    { icon: Rocket, title: "Deploy", description: "I handle the deployment process, making your product live and available to your users." },
]

export const skillCategories = [
  {
    title: "Mobile Development",
    icon: Smartphone,
    description: "Crafting seamless experiences on iOS and Android.",
    skills: ["Flutter", "Android (Kotlin)", "Firebase", "Swift/SwiftUI (Basic)"],
  },
  {
    title: "Web Development",
    icon: Globe,
    description: "Building fast, modern, and responsive websites.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "AI & Chatbots",
    icon: BrainCircuit,
    description: "Leveraging artificial intelligence for smart solutions.",
    skills: ["Dialogflow", "Botpress", "Snatchbot", "Chatling", "Zoho Sales IQ", "Genkit / LLMs"],
  },
  {
    title: "Design & Branding",
    icon: Brush,
    description: "Creating visuals that tell a compelling story.",
    skills: ["UI/UX Implementation", "Logo & Brand Identity", "Flyers & Social Media Graphics", "Canva", "Corel Draw"],
  },
  {
    title: "Automation & Prompting",
    icon: Wand2,
    description: "Engineering efficient workflows and creative outputs.",
    skills: ["Advanced Prompt Engineering", "Image & Text Generation", "Automated Workflows", "ChatGPT", "Claude", "Grok", "Google AI Studio"],
  },
  {
    title: "Core Technologies",
    icon: GitGraph,
    description: "The foundational tools of my trade.",
    skills: ["Git & Version Control", "API Integration (REST & GraphQL)", "Node.js (Basic)"],
  },
];

export const projects = [
  {
    id: 'amanda-food-bank',
    title: 'Amanda Food Bank App',
    category: 'Mobile App',
    description: 'A comprehensive platform connecting buyers, sellers, and riders for a seamless food ordering and delivery experience.',
    techStack: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'ImgBB API'],
    features: ['Real-time order tracking', 'In-app chat', 'Multi-role user system'],
    links: {
      github: '#',
      live: '#',
    },
  },
   {
    id: 'stay-nest',
    title: 'StayNest',
    category: 'Website',
    description: 'An Airbnb-like platform where hosts can upload apartment listings and guests can reserve stays, charged per night.',
    techStack: ['TypeScript', 'Firebase', 'Tailwind CSS'],
    features: ['User authentication', 'Listing creation for hosts', 'Booking and reservation system', 'Real-time availability'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'treasure-bot',
    title: 'Treasure Bot for Arc View Investment',
    category: 'AI/Chatbot',
    description: 'An intelligent financial assistant named "Treasure" for Arc View Investment, designed to answer client queries about investment products, services, and account information.',
    techStack: ['Dialogflow', 'Node.js'],
    features: ['24/7 client support', 'Investment product information', 'Secure data handling'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'learn-academia-bot',
    title: 'Learn Academia Telegram Bot',
    category: 'AI/Chatbot',
    description: 'A Telegram-based educational bot for Learn Academia, delivering course materials, quizzes, and automated assistance to students on-demand.',
    techStack: ['Botpress', 'Telegram API'],
    features: ['Automated lesson delivery', 'Interactive quizzes', 'Student progress tracking'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'bokku-mart-bot',
    title: 'Bokku Mart E-commerce Bot',
    category: 'AI/Chatbot',
    description: 'An e-commerce assistant for Bokku Mart that helps users find products, track orders, and answer frequently asked questions, integrated directly into their website.',
    techStack: ['Snatchbot', 'Dialogflow', 'Telegram API'],
    features: ['Product search & recommendations', 'Order status lookup', 'Live agent handoff'],
    links: {
      github: '#',
      live: '#',
    },
  },
    {
    id: 'dowen-college-bot',
    title: 'Dowen College Admissions Bot',
    category: 'AI/Chatbot',
    description: 'An admissions and information bot for Dowen College, helping prospective parents and students get instant answers about enrollment, fees, and curriculum.',
    techStack: ['Dialogflow', 'Website Integration'],
    features: ['Admissions process guidance', 'FAQ automation', 'Lead capture form'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'rainbow-college-bot',
    title: 'Rainbow College Info Bot',
    category: 'AI/Chatbot',
    description: 'A friendly chatbot for Rainbow College to engage with website visitors, providing information about school programs, events, and campus life.',
    techStack: ['Chatling', 'Dialogflow'],
    features: ['Event schedules', 'Program details', 'Virtual campus tour guide'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'tj-favour-bot',
    title: 'TJ Favour Training Bot',
    category: 'AI/Chatbot',
    description: 'A course registration and information bot for TJ Favour Global, allowing potential students to inquire about courses, schedules, and sign up directly via chat.',
    techStack: ['Dialogflow'],
    features: ['Course catalog browsing', 'Automated registration', 'Student support'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'riddles-bot',
    title: 'Riddles Bot',
    category: 'AI/Chatbot',
    description: 'A fun and engaging Telegram bot that challenges users with a variety of riddles, tracks scores, and provides hints.',
    techStack: ['Botpress', 'Telegram API', 'Dialogflow'],
    features: ['Large riddle database', 'Scoring system', 'Hint and answer reveals'],
    links: {
      github: '#',
    },
  },
    {
    id: 'tj-favour-global',
    title: 'TJ Favour Global Website',
    category: 'Website',
    description: 'A professional portfolio website for a computer and music training center, designed to attract new students.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    features: ['Service listings', 'Contact form', 'Responsive design'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    id: 'startup-branding',
    title: 'Startup Brand Identity',
    category: 'Design',
    description: 'Complete branding package for a new fintech startup, including logo, color palette, typography, and social media templates.',
    techStack: ['Figma', 'Illustrator', 'Photoshop', 'Corel Draw', 'Canva'],
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Collateral'],
    links: {
      live: '#',
    },
  },
  {
    id: 'calculator-app',
    title: 'Calculator App',
    category: 'Mobile App',
    description: 'A simple, yet elegant calculator app built with Kotlin as part of my skill-building and practice projects.',
    techStack: ['Kotlin'],
    features: ['Standard arithmetic operations', 'Clean, minimal UI', 'Responsive layout'],
    links: {
      github: '#',
    },
  },
   {
    id: 'web-dev-academy',
    title: 'Web Dev Academy App',
    category: 'Mobile App',
    description: 'An in-progress academic application designed to teach the fundamentals of web development in an interactive way.',
    techStack: ['Flutter', 'Firebase'],
    features: ['Interactive lessons', 'Quizzes & challenges', 'Progress tracking'],
    links: {
      github: '#',
    },
  },
   {
    id: 'jodams-optician',
    title: 'Jodams Optician Website',
    category: 'Website',
    description: 'A clean, professional website for an optician clinic, featuring service information and appointment booking.',
    techStack: ['React', 'CSS'],
    features: ['Service catalog', 'Appointment form', 'Contact information'],
    links: {
      live: '#',
    },
  },
  {
    id: 'ai-image-workflow',
    title: 'AI Image Generation Workflow',
    category: 'Prompt Engineering',
    description: 'An automated workflow using advanced prompt engineering to generate consistent, on-brand images for social media marketing.',
    techStack: ['Prompt Engineering', 'Genkit', 'Automation Script'],
    features: ['Consistent character/style', 'Batch image generation', 'API-driven workflow'],
    links: {
      github: '#',
    },
  },
];

export const testimonials = [
  {
    name: 'Mr. David Mba',
    role: 'CEO, Strategic Business Techspace',
    feedback: 'As a chatbot development teacher, I’ve seen many students, but Joshua’s dedication is outstanding. He has a natural talent for grasping complex AI concepts and applying them to build practical, effective chatbot solutions. A true asset to any team.',
    imageId: 'testimonial-david-mba',
  },
  {
    name: 'Mr. Ben Onuorah',
    role: 'Founder, TEA',
    feedback: 'Joshua was one of my most impressive Python students. His ability to learn quickly and his artistic eye give him a unique edge in tech. He understands both the logic and the aesthetics of building great products.',
    imageId: 'testimonial-ben-onuorah',
  },
  {
    name: 'Amina Musa',
    role: 'Founder, KwikServe Logistics',
    feedback: 'Josh is a phenomenal talent. He took our vision and built a complete solution—app, website, and branding—that exceeded our expectations. His expertise in Firebase is a game-changer.',
    imageId: 'testimonial-1',
  },
  {
    name: 'Chidi Okoro',
    role: 'CTO, TechSavvy Nigeria',
    feedback: 'The AI chatbot solution Josh built for us has revolutionized our support system. He was professional, communicative, and delivered a high-quality, intelligent product that works perfectly for our Nigerian user base.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Tola Adeyemi',
    role: 'CEO, InnovateLagos',
    feedback: 'Working with Josh was a pleasure. He is a true problem-solver and his design sense is impeccable. He handled our entire digital presence, and the results have been outstanding.',
    imageId: 'testimonial-3',
  },
];

export const journey = [
    {
        title: "The Spark: Curiosity & Creative Beginnings",
        description: "I started my tech journey driven by curiosity and creativity, exploring how design and technology come together to communicate ideas and solve problems.",
        focus: ["Creative Thinking", "Exploration"]
    },
    {
        title: "Design Foundations: Graphics & Visual Communication",
        description: "I built a strong foundation in graphics design, learning branding, layout structure, color harmony, and how visuals influence user trust and engagement.",
        focus: ["Graphics Design", "Branding", "UI Sense"]
    },
    {
        title: "Web & Structure: Understanding the Web",
        description: "I moved into web development, learning how digital products are structured, responsive, and optimized for real users across devices.",
        focus: ["HTML/CSS", "Responsive Design", "Web Development"]
    },
    {
        title: "Mobile Development: Building Real Applications",
        description: "I transitioned into mobile app development using Flutter and Android (Kotlin), building functional apps with clean UI and real-world use cases.",
        focus: ["Flutter", "Android (Kotlin)", "UI Implementation"]
    },
    {
        title: "Backend & Scale: Firebase & System Thinking",
        description: "I began building scalable systems with Firebase, handling authentication, databases, real-time updates, and app logic that grows with users.",
        focus: ["Firebase", "Backend Logic", "Scalability"]
    },
    {
        title: "AI & Automation: Chatbots & Prompt Engineering",
        description: "I expanded into AI-powered solutions, creating chatbots and mastering prompt engineering to automate workflows and improve user engagement.",
        focus: ["Chatbot Development", "AI", "Prompt Engineering"]
    },
    {
        title: "Product Builder: End-to-End Solutions",
        description: "Today, I work as a product-focused builder, combining design, development, AI, and strategy to deliver complete digital solutions.",
        focus: ["Product Thinking", "Full-Stack Solutions"]
    }
];

export const detailedJourney = [
    {
        icon: Sparkles,
        title: "Building the Foundations",
        description: (
            <>
                <p>I began with graphics design, learning visual balance, branding, and communication. This phase shaped my eye for detail and taught me how users see and feel digital products, a skill that still influences how I build today.</p>
                <p className="mt-2">Simultaneously, I dove into basic web development, understanding structure, responsiveness, and layout.</p>
            </>
        ),
        skills: ["Graphics Design", "Branding", "HTML/CSS", "UI/UX Principles"],
    },
    {
        icon: Smartphone,
        title: "Expanding Into Development",
        description: (
            <p>As my confidence grew, I moved deeper into mobile app development using Flutter and Android (Kotlin), alongside building backend systems with Firebase for authentication, databases, and real-time features. This stage marked a shift from “learning” to building real-world applications.</p>
        ),
        skills: ["Flutter", "Android (Kotlin)", "Firebase", "UI Implementation"],
    },
    {
        icon: BotMessageSquare,
        title: "Embracing AI & Automation",
        description: (
            <p>I ventured into chatbot development, building automated solutions for customer support and engagement. This taught me the power of AI in creating efficient, user-centric systems.</p>
        ),
        skills: ["Chatbot Development", "Dialogflow", "Automation"],
    },
    {
        icon: Layers,
        title: "Becoming a Product-Focused Builder",
        description: (
            <p>With experience came clarity. I realized my strength wasn’t just in one skill, but in connecting ideas, design, AI, and technology into complete products. I began working on full mobile apps, scalable backends, and conversion-focused websites.</p>
        ),
        skills: ["Product Thinking", "System Design", "Full-Stack Solutions"],
    },
    {
        icon: Wand2,
        title: "Mastering Advanced AI",
        description: (
            <p>I dove into prompt engineering, creating sophisticated workflows for consistent, high-quality AI text and image outputs. This enabled me to build more intelligent and creative features into my projects.</p>
        ),
        skills: ["Prompt Engineering", "Genkit", "AI Workflows", "Image Generation"],
    },
    {
        icon: TrendingUp,
        title: "Continuous Growth",
        description: (
            <p>Today, I continue to refine my craft, deepening my expertise in Android with Kotlin while constantly improving my approach to architecture, performance, UI/UX, and product strategy. My journey is still unfolding, driven by a commitment to building meaningful solutions.</p>
        ),
        skills: ["Architecture", "Performance Tuning", "Product Strategy"],
    },
];

export const designImages = [
  "https://i.ibb.co/qY12LRFg/Beige-Aesthetic-Collage-Motivational-Quote-Phone-Wallpaper-20241214-134309-0000.png",
  "https://i.ibb.co/tPwghkgW/Beige-Creative-Sale-Countdown-Instagram-Story-20250115-155418-0000.png",
  "https://i.ibb.co/Hf0VSLSb/Beige-Scrapbook-Happy-Birthday-Instagram-Story-20240927-072908-0000.png",
  "https://i.ibb.co/spFbnNvk/Beige-White-Organic-Scrapbook-Nature-Photo-Collage-20240926-062602-0000.png",
  "https://i.ibb.co/7xcYzHfs/Black-Aesthetic-Photo-Phone-Camera-Film-Frame-Instagram-Story-20240926-062936-0000.png",
  "https://i.ibb.co/67mfPx6K/Black-and-Gold-Modern-Happy-Birthday-Card-20250103-191925-0000.png",
  "https://i.ibb.co/0yqxKj4s/Black-and-White-Typographic-Birthday-Instagram-Story-20250115-215827-0000.png",
  "https://i.ibb.co/bMHgphjg/Black-Minimalist-Happy-Birthday-Poster-20241022-090825-0000.png",
  "https://i.ibb.co/mfdpGpD/Black-Modern-Birthday-Plaque-Instagram-Post-20241108-093230-0000.png",
  "https://i.ibb.co/X9qSQzk/black-white-elegant-happy-birthday-design-instagram-post-20250904-155248-0000.jpg",
  "https://i.ibb.co/VYYHgT1N/Blue-Modern-Happy-Birthday-Greeting-Instagram-Post-20241103-213620-0000.png",
  "https://i.ibb.co/Gfcr0G0y/Brown-and-Beige-Aesthetic-Happy-Birthday-Facebook-Post-20240926-064349-0000.png",
  "https://i.ibb.co/bgf6HLdn/Brown-and-Black-Aesthetic-Couple-Photo-Collage-Phone-Wallpaper-20241214-134823-0000.png",
  "https://i.ibb.co/35n1dBC4/Brown-Minimalist-Notification-Phone-Wallpaper-20240923-152438-0000.png",
  "https://i.ibb.co/0wZGfzF/Brown-Minimalist-Notification-Phone-Wallpaper-20241031-152827-0000.png",
  "https://i.ibb.co/1tGxpL6k/file-00000000adf86246841deb8e5d212d76.png",
  "https://i.ibb.co/TBLrFfyD/file-00000000c328620aafb9e49da40992fe.png",
  "https://i.ibb.co/GQ2TVXGJ/file-00000000e21061f89c5be914a7e64855-1.png",
  "https://i.ibb.co/fzknPkhy/file-00000000ec086243bd3f7f2afa40f289.png",
  "https://i.ibb.co/XfMBVXrW/file-000000001db862469e4600f9127652bc.png",
  "https://i.ibb.co/Dg5cjv0Z/file-000000001e88624686fb0057741a80a5.png",
  "https://i.ibb.co/wFBbJ3HK/file-000000002a786243ba37a640fb171b8d-2.png",
  "https://i.ibb.co/zhzGhsfr/file-000000003da461fd8a5d84905513eec0.png",
  "https://i.ibb.co/RGQ1Tt9Z/file-0000000052cc61fba40dbea04bb170ec.png",
  "https://i.ibb.co/0yRnbQy1/file-00000000979461f4a42869025da15e0f.png",
  "https://i.ibb.co/RGtG42Hr/file-0000000001846246b5510dd93c3d15c0.png",
  "https://i.ibb.co/YB6qQ6CQ/file-000000006874620a8c3467c0a444b4be.png",
  "https://i.ibb.co/mrGnZGv4/file-0000000017106243bfb32ff50324e794.png",
  "https://i.ibb.co/xKvBG95s/Gold-Black-Minimalist-Happy-New-Year-Greeting-Instagram-Story-20250101-021508-0000.png",
  "https://i.ibb.co/Fkdfc5BJ/Gold-and-Black-Modern-Happy-Birthday-Your-Story-20241108-064802-0000.png",
  "https://i.ibb.co/XfGPzxYg/Gold-Black-Happy-New-Year-Greeting-Card-20250101-020706-0000.png",
  "https://i.ibb.co/0pBT7fVk/Happy-Birthday-Instagram-Post-20241108-094241-0000.png",
  "https://i.ibb.co/wZsJ64w7/Logo-20250220-135550-0000.png",
  "https://i.ibb.co/275QqQ30/Pink-and-White-Modern-Photo-and-Balloons-Happy-Birthday-Your-Story-20250103-191231-0000.png",
  "https://i.ibb.co/8DQ9c9Cj/Pink-Brown-Happy-Birthday-Instragram-Post-20241103-213823-0000.png",
  "https://i.ibb.co/F4728f6N/Rustic-Neon-Brown-Facebook-Male-30th-Birthday-Invitation-20240926-063707-0000.png",
  "https://i.ibb.co/jkk7yyL8/White-and-Yellow-Minimalist-Happy-Birthday-Instagram-Post-20241022-090458-0000.png",
  "https://i.ibb.co/Hf5VXjrd/White-Blue-Simple-Happy-Birthday-Your-Story-20240927-061343-0000.png",
  "https://i.ibb.co/KpTKGPd6/white-modern-happy-birtday-instagram-post-20250424-161823-0000.png",
  "https://i.ibb.co/fdSWmjFK/White-Modern-happy-birthday-Flyer-20241103-214040-0000.png",
  "https://i.ibb.co/ZznkTNxC/des1.png",
  "https://i.ibb.co/XfXpwsLT/Black-Gold-Modern-Restaurant-Business-Flyer.png",
  "https://i.ibb.co/vC5rKSpY/Red-Black-and-White-Aesthetic-Collage-Creative-Day-Tour-Poster.png",
  "https://i.ibb.co/8LWFGDcd/declaration-4.png",
  "https://i.ibb.co/3yxZ0PMw/Gemini-Generated-Image-ic9icdic9icdic9i.png"
];
