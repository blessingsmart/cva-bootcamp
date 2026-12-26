export const BOOTCAMP_REGISTRATION_URL = "https://lnkd.in/eRnjK45d";
export const BOOTCAMP_WHATSAPP_URL =
  "https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t";
export const BOOTCAMP_LINKEDIN_URL = "https://lnkd.in/eaDr7y7N";
export const BOOTCAMP_EMAIL = "computervisionafrica@gmail.com";
export const BOOTCAMP_WHATSAPP_NUMBER = "+254748703778";
export const BOOTCAMP_WHATSAPP_DISPLAY = "+254 748 703 778";

export const BOOTCAMP_DATES = {
  applicationDeadlineISO: "2027-01-20T23:59:59+01:00",
  applicationDeadlineLabel: "January 20, 2027",
  registrationFinalDateLabel: "January 21, 2027",
  acceptanceEmailsLabel: "January 21, 2027",
  startDateLabel: "January 25, 2027",
  endDateLabel: "April 2, 2027",
  durationLabel: "3 Months (10 Weeks Intensive)",
};

export interface CurriculumModule {
  number: string;
  title: string;
  shortTitle: string;
  phase: "Foundations" | "Core AI" | "Production & Infra";
  summary: string;
  outcomes: string[];
  tools: string[];
  duration: string;
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    number: "01",
    title: "AI, Neural Networks & Deep Learning Mathematics",
    shortTitle: "Deep Learning Math",
    phase: "Foundations",
    summary:
      "Build rock-solid intuition behind how neural networks actually learn—from linear algebra and calculus to backpropagation and optimization.",
    outcomes: [
      "Vectors, matrices, dot products, and tensor transformations",
      "Gradients, partial derivatives, and the chain rule in backprop",
      "Loss functions, gradient descent, Adam, and regularization",
      "Implementing a neural network forward & backward pass from scratch",
    ],
    tools: ["NumPy", "Matplotlib", "Jupyter"],
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Computer Vision & CNN Mathematics",
    shortTitle: "CV & CNN Math",
    phase: "Foundations",
    summary:
      "Understand pixels, filters, convolutions, and spatial hierarchies mathematically before reaching for high-level vision frameworks.",
    outcomes: [
      "Image representation, color spaces, and matrix kernels",
      "Convolution operations, stride, padding, and feature maps",
      "Pooling layers, receptive fields, and activation functions",
      "Classic to modern CNN architectures (LeNet, ResNet, YOLO intuition)",
    ],
    tools: ["NumPy", "OpenCV", "SciPy"],
    duration: "Week 2",
  },
  {
    number: "03",
    title: "Computer Vision & AI with Python",
    shortTitle: "CV & AI in Python",
    phase: "Foundations",
    summary:
      "Move from theory into hands-on engineering: preprocess real datasets, train custom vision models, and evaluate performance rigorously.",
    outcomes: [
      "Data loading, augmentation, and labeling best practices",
      "Image classification, object detection, and segmentation pipelines",
      "Transfer learning and fine-tuning pretrained models",
      "Error analysis, confusion matrices, and mAP/F1 evaluation",
    ],
    tools: ["Python", "PyTorch", "OpenCV", "YOLOv8"],
    duration: "Weeks 3–4",
  },
  {
    number: "04",
    title: "Large Language Models (LLMs)",
    shortTitle: "Large Language Models",
    phase: "Core AI",
    summary:
      "Master transformer fundamentals, prompt engineering, embeddings, retrieval-augmented generation (RAG), and practical LLM applications.",
    outcomes: [
      "Tokenization, attention mechanisms, and transformer architecture",
      "Structured prompting, context windows, and evaluation",
      "Embeddings, vector search, and building grounded RAG systems",
      "Working with open-weight and API-hosted LLMs responsibly",
    ],
    tools: ["Transformers", "Ollama", "Vector DBs", "OpenAI / Gemini APIs"],
    duration: "Weeks 5–6",
  },
  {
    number: "05",
    title: "AI Agents & Agentic Workflows",
    shortTitle: "AI Agents",
    phase: "Core AI",
    summary:
      "Design autonomous systems that reason, call tools, retain state, and collaborate across multi-step real-world workflows.",
    outcomes: [
      "Tool calling, function schemas, and structured outputs",
      "State management, memory, and multi-step orchestration",
      "Building reliable agent graphs with human-in-the-loop guards",
      "Debugging, tracing, and preventing hallucination loops",
    ],
    tools: ["LangGraph", "Python", "Function Calling"],
    duration: "Week 7",
  },
  {
    number: "06",
    title: "Writing APIs for AI",
    shortTitle: "AI APIs",
    phase: "Production & Infra",
    summary:
      "Wrap your trained vision models, LLMs, and agents behind clean, fast, documented backend APIs ready for web and mobile products.",
    outcomes: [
      "RESTful API design for inference and streaming responses",
      "Request validation, batching, async handling, and error codes",
      "Containerizing AI services with Docker for reproducibility",
      "Securing endpoints with API keys, rate limits, and logging",
    ],
    tools: ["FastAPI", "Flask", "Docker", "REST / JSON"],
    duration: "Week 8",
  },
  {
    number: "07",
    title: "Deploying AI Models on Google Cloud & AWS",
    shortTitle: "GCP & AWS Deployment",
    phase: "Production & Infra",
    summary:
      "Ship your AI applications to production cloud environments with scalable compute, HTTPS endpoints, monitoring, and cost control.",
    outcomes: [
      "Comparing serverless, container, and VM deployment strategies",
      "Deploying containerized AI APIs on Google Cloud & AWS",
      "Managing secrets, environment variables, and cloud storage",
      "Monitoring latency, uptime, and optimizing inference spend",
    ],
    tools: ["Google Cloud", "AWS", "Docker", "CI/CD"],
    duration: "Week 9",
  },
  {
    number: "08",
    title: "Setting Up Your Own AI Servers",
    shortTitle: "Self-Hosted AI Servers",
    phase: "Production & Infra",
    summary:
      "Take full ownership of your stack by provisioning self-hosted GPU/CPU servers to run open-weight models locally and in production.",
    outcomes: [
      "Linux server setup, SSH hardening, and reverse proxies",
      "Installing CUDA drivers, model runners, and local inference stacks",
      "Running LLMs and vision models efficiently on CPU & GPU",
      "Cost tradeoffs between cloud APIs and self-hosted AI infrastructure",
    ],
    tools: ["Linux", "CUDA", "Nginx", "Ollama / vLLM"],
    duration: "Week 10",
  },
];

export interface TimelineItem {
  date: string;
  label: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const IMPORTANT_DATES: TimelineItem[] = [
  {
    date: "January 20, 2027",
    label: "Step 01",
    title: "Application Deadline",
    description:
      "Submit your CVA 1.0 registration form before applications close. (Final registration cutoff: January 21, 2027.)",
    highlight: true,
  },
  {
    date: "January 21, 2027",
    label: "Step 02",
    title: "Selection & Acceptance Emails",
    description:
      "Our team reviews all applications and sends official acceptance emails to selected participants. Check your inbox, spam, and promotions folders.",
  },
  {
    date: "January 25, 2027",
    label: "Step 03",
    title: "Bootcamp Kickoff",
    description:
      "CVA 1.0 officially begins! Join live sessions, meet your mentors and cohort peers from 100+ countries, and start Module 01.",
    highlight: true,
  },
  {
    date: "April 2, 2027",
    label: "Step 04",
    title: "Graduation & Capstone Showcase",
    description:
      "Wrap up 3 intensive months of hands-on AI engineering—ready to deploy production AI systems and turn ideas into startups.",
  },
];

export interface GetInvolvedTrack {
  id: "speakers" | "volunteers" | "sponsors";
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  idealFor: string[];
  primaryCta: string;
  emailSubject: string;
  emailBody: string;
  secondaryCta: string;
  whatsappText: string;
}

export const INVOLVED_TRACKS: GetInvolvedTrack[] = [
  {
    id: "speakers",
    badge: "Call for Speakers",
    title: "Share Your Expertise With 4,000+ Builders",
    subtitle: "Guest lectures, hands-on workshops & live technical demos",
    description:
      "We're inviting AI engineers, ML researchers, founders, and cloud architects to lead practical sessions across Computer Vision, Deep Learning Math, LLMs, AI Agents, APIs, and production infrastructure.",
    highlights: [
      "Reach 4,000+ ambitious learners across 100+ countries",
      "Co-branded promotion across CVA LinkedIn, WhatsApp, and YouTube",
      "Flexible remote delivery—host a 60–90 min workshop, clinic, or talk",
      "Directly shape the next generation of African AI engineers & founders",
    ],
    idealFor: [
      "AI / ML & Computer Vision Engineers",
      "LLM & Agentic Systems Practitioners",
      "MLOps, GCP, AWS & Linux Infrastructure Leads",
      "AI Startup Founders & Researchers",
    ],
    primaryCta: "Apply as a Speaker",
    emailSubject: "CVA 1.0 — Speaker Application",
    emailBody:
      "Hello CVA Team,\n\nI would love to speak or host a workshop during the CVA 1.0 AI Bootcamp.\n\nName:\nRole / Organization:\nLinkedIn / Portfolio:\nProposed Topic / Module:\nPreferred Availability (Jan 25 – Apr 2, 2027):\n\nBest regards,",
    secondaryCta: "Message on WhatsApp",
    whatsappText:
      "Hello CVA Team! I'd like to apply as a speaker/workshop facilitator for the CVA 1.0 3-Month AI Bootcamp.",
  },
  {
    id: "volunteers",
    badge: "Call for Volunteers",
    title: "Help Power a Global Free AI Movement",
    subtitle: "Mentorship, community ops, moderation & technical support",
    description:
      "Behind every high-impact cohort is a dedicated team of volunteers keeping sessions smooth, debugging learner code, managing community channels, and spotlighting builder wins.",
    highlights: [
      "Official CVA 1.0 volunteer recognition & community leadership experience",
      "Hands-on networking with global AI speakers, sponsors, and founders",
      "Flexible weekly commitment tailored to your schedule and strengths",
      "Choose technical mentorship, operations, media, or learner support",
    ],
    idealFor: [
      "Teaching Assistants & Code-Clinic Mentors",
      "Community Moderators (WhatsApp / Live Calls)",
      "Event Operations & Scheduling Coordinators",
      "Content, Design & Social Media Storytellers",
    ],
    primaryCta: "Join as a Volunteer",
    emailSubject: "CVA 1.0 — Volunteer Application",
    emailBody:
      "Hello CVA Team,\n\nI would like to volunteer for the CVA 1.0 AI Bootcamp.\n\nName:\nLocation / Timezone:\nLinkedIn / GitHub:\nPreferred Role (Mentor / Community Ops / Media / Technical Support):\nWeekly Hours Available:\n\nBest regards,",
    secondaryCta: "Message on WhatsApp",
    whatsappText:
      "Hello CVA Team! I'm interested in volunteering for the CVA 1.0 3-Month AI Bootcamp.",
  },
  {
    id: "sponsors",
    badge: "Call for Sponsors & Partners",
    title: "Back Accessible AI Education Across Africa",
    subtitle: "Financial support, cloud credits, GPU compute, tools & mentorship",
    description:
      "Partner with Computer Vision Africa to keep CVA 1.0 100% free while putting your brand, tools, and opportunities in front of 4,000+ emerging AI engineers, developers, and innovators worldwide.",
    highlights: [
      "High-visibility brand placement across bootcamp sessions, slides & web",
      "Direct talent pipeline to 4,000+ vetted, motivated AI learners",
      "Co-hosted product workshops, hackathons, or sponsored capstone tracks",
      "Impact reporting celebrating the builders your partnership empowered",
    ],
    idealFor: [
      "Cloud & GPU Compute Credits (GCP, AWS, Inference)",
      "Software Tools, API Credits & Developer Platforms",
      "Financial Sponsorships & Cohort Scholarships",
      "Universities, Hubs, Hiring Partners & AI Mentors",
    ],
    primaryCta: "Sponsor or Partner With Us",
    emailSubject: "CVA 1.0 — Sponsorship & Partnership Inquiry",
    emailBody:
      "Hello CVA Team,\n\nOur organization is interested in sponsoring or partnering with Computer Vision Africa for CVA 1.0.\n\nName & Role:\nOrganization / Website:\nType of Support (Financial / Cloud Credits / Compute / Tools / Mentorship):\nGoals / Notes:\n\nBest regards,",
    secondaryCta: "Discuss on WhatsApp",
    whatsappText:
      "Hello CVA Team! We're interested in sponsoring or partnering with the CVA 1.0 3-Month AI Bootcamp.",
  },
];

export interface BootcampFAQItem {
  question: string;
  answer: string;
}

export const BOOTCAMP_FAQS: BootcampFAQItem[] = [
  {
    question: "Is the CVA 1.0 AI Bootcamp really 100% free?",
    answer:
      "Yes. Participation in the entire 3-month bootcamp (January 25 – April 2, 2027) is 100% free. Our mission is to make rigorous, production-ready AI and Computer Vision education accessible across Africa and globally.",
  },
  {
    question: "How do I know if I have been accepted?",
    answer:
      "Our team reviews all submitted registrations and selects participants for the cohort. Official acceptance emails will be sent on January 21, 2027. Be sure to check your inbox, spam, and promotions folders, and follow Computer Vision Africa on LinkedIn so you don't miss an update.",
  },
  {
    question: "When is the application deadline?",
    answer:
      "Applications are scheduled to close on January 20, 2027 (with final registration cutoff listed as January 21, 2027, the same day acceptance emails go out). We strongly recommend registering as early as possible.",
  },
  {
    question: "Who can apply for CVA 1.0?",
    answer:
      "Anyone passionate about AI, Computer Vision, LLMs, and building real-world solutions can apply—whether you're a student, developer, researcher, or aspiring founder. We've already welcomed 4,000+ registrations from 100+ countries in just two weeks.",
  },
  {
    question: "What happens after I register?",
    answer:
      "First, complete the registration form. Second, join our official WhatsApp community to connect with fellow applicants and catch live announcements. Third, follow our LinkedIn page and watch your email inbox on January 21, 2027 for your acceptance decision.",
  },
  {
    question: "Can my company sponsor, provide credits, or send speakers?",
    answer:
      "Absolutely! We welcome financial sponsors, cloud/GPU credit providers, developer tool partners, guest speakers, and volunteers. Use the Get Involved section on this page or reach out directly at computervisionafrica@gmail.com or +254 748 703 778.",
  },
];

export const BOOTCAMP_PARTNERS = [
  { name: "iClearer", logo: "/partners/iclearer.png" },
  { name: "MealLensAI", logo: "/partners/meallensai.png" },
  { name: "KodeCamp", logo: "/partners/kodecamp.png" },
  { name: "KodeHauz", logo: "/partners/kodehauz.png" },
];
