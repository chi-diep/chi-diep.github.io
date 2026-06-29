import { Github, Linkedin, Mail, FileText } from "lucide-react";
import type { EducationItem, ExperienceItem, NavItem, ProjectCaseStudy, SkillGroup, Stat } from "@/types/portfolio";

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const stats: Stat[] = [
  { value: "MBA + M.S.", label: "AI and Business Analytics candidate" },
  { value: "3.96", label: "Graduate GPA at USF" },
  { value: "4+", label: "Years leading initiatives" },
  { value: "20M+", label: "Records managed in analytical support" }
];

export const experiences: ExperienceItem[] = [
  {
    role: "Data Analyst Intern",
    organization: "Sonera",
    location: "Tampa, FL",
    period: "May 2026 - Present",
    theme: "Telecommunications analytics and deliverability intelligence",
    highlights: [
      "Investigates call deliverability failures through CDR forensics, behavioral pattern analysis, and targeted remediation planning.",
      "Translates KPI reporting and quarterly account health assessments into business intelligence for escalated accounts."
    ]
  },
  {
    role: "Research Assistant",
    organization: "University of South Florida",
    location: "Tampa, FL",
    period: "Jan 2026 - May 2026",
    theme: "Food recommendation systems for health and disaster relief",
    highlights: [
      "Built context-aware recommender logic that connects health needs and emergency constraints with practical recipe options.",
      "Worked with research partners to turn health requirements into measurable objectives and project indicators."
    ]
  },
  {
    role: "Graduate Teaching Assistant",
    organization: "University of South Florida",
    location: "Tampa, FL",
    period: "Jan 2025 - Jan 2026",
    theme: "Data analytics and management education",
    highlights: [
      "Supported more than 300 Data Analytics in Business students with Excel, R, quantitative analysis, and result interpretation.",
      "Created learning resources and personalized support for 450+ Principles of Management students, earning 95% positive feedback."
    ]
  },
  {
    role: "System Support Analyst",
    organization: "Enterprise Tax Solution, Inc.",
    location: "Mount Pleasant, MI",
    period: "Dec 2022 - Jan 2024",
    theme: "Enterprise systems, compliance, and reporting",
    highlights: [
      "Configured, tested, and reconciled SAP systems for Fortune 200 clients to strengthen audit readiness and compliance.",
      "Managed 20M+ records with Excel and Power Query to improve reporting accuracy and performance monitoring."
    ]
  },
  {
    role: "Project Management Intern",
    organization: "TRO, Omnicom Group",
    location: "London, UK",
    period: "Sep 2021 - Dec 2021",
    theme: "Healthcare training and AR product delivery",
    highlights: [
      "Coordinated AR development for healthcare training and planned 10 interactive modules using agile methods and Figma.",
      "Used Wrike and Google Analytics to monitor project performance and support a 40% NPS increase."
    ]
  },
  {
    role: "Assistant Program Manager",
    organization: "Central Michigan University",
    location: "Mount Pleasant, MI",
    period: "Jan 2021 - Aug 2022",
    theme: "Student success operations and leader development",
    highlights: [
      "Rebranded the Supplemental Instruction Program, contributing to a 60% increase in student applications.",
      "Built Access-Excel systems for training records and helped recruit and train 38 cross-disciplinary leaders."
    ]
  },
  {
    role: "Web Content Strategist",
    organization: "Central Michigan University",
    location: "Mount Pleasant, MI",
    period: "May 2021 - Aug 2021",
    theme: "CMS workflow, testing, and performance dashboards",
    highlights: [
      "Improved Sitefinity CMS workflow, reducing content publishing time by 40%.",
      "Implemented A/B testing, improved click-through rates by 20%, and built KPI dashboards for tracking."
    ]
  },
  {
    role: "Supplemental Instructor for Accounting",
    organization: "Central Michigan University",
    location: "Mount Pleasant, MI",
    period: "Jan 2020 - Aug 2021",
    theme: "Peer instruction and quantitative learning support",
    highlights: [
      "Designed independent sessions for 50-70 students, turning accounting concepts into clear practice exercises.",
      "Helped regular attendees achieve 20-30% higher exam scores across four semesters."
    ]
  },
  {
    role: "Assistant Manager / PIC",
    organization: "Panda Express",
    location: "Detroit, MI",
    period: "Sep 2022 - Dec 2022",
    theme: "Operations management and team development",
    highlights: [
      "Streamlined workflows to reduce average wait times by 30% while improving service quality.",
      "Recruited, trained, and managed a 15+ member team, improving retention by 20%."
    ]
  },
  {
    role: "Student Assistant",
    organization: "Central Michigan University",
    location: "Mount Pleasant, MI",
    period: "May 2020 - Aug 2020",
    theme: "Campus experience and student services",
    highlights: [
      "Led 100+ campus tours and trained 40 tour guides to deliver a consistent campus experience.",
      "Supported prospective students and families with administrative needs and issue resolution."
    ]
  },
  {
    role: "Staff Manager",
    organization: "International Advisory Board, Central Michigan University",
    location: "Mount Pleasant, MI",
    period: "Sep 2018 - May 2019",
    theme: "International student support and community building",
    highlights: [
      "Supported international students by addressing diverse needs and helping improve academic success.",
      "Developed early leadership experience across student-facing service and cross-cultural problem solving."
    ]
  }
];

export const projects: ProjectCaseStudy[] = [
  {
    title: "Telecommunications Analytics",
    period: "2026",
    image: "/images/project-telecommunications-analytics.png",
    problem: "Call deliverability teams need to understand why answer rates, compliance signals, and account health change across complex traffic patterns.",
    approach: "Analyzed CDR behavior, surfaced account-level KPI patterns, and framed remediation strategies for escalated accounts.",
    technologies: ["CDR analysis", "KPI reporting", "Pattern analysis", "Business intelligence"],
    outcome: "Delivered targeted insight for compliance and answer-rate improvement work at Sonera.",
    learning: "Operational analytics works best when technical diagnosis is paired with clear stakeholder-ready recommendations.",
    accent: "cyan"
  },
  {
    title: "Food Recommendation System",
    period: "Jan 2026 - May 2026",
    image: "/images/research-food-recommendation.png",
    problem: "People with health needs or disaster constraints may need safe, realistic meal options under limited conditions.",
    approach: "Translated health and emergency requirements into recommender objectives, then shaped recipe matching around context and practicality.",
    technologies: ["Recommendation systems", "Health analytics", "Research design", "Python"],
    outcome: "Produced a research-backed direction for a context-aware recipe recommender.",
    learning: "AI systems are more useful when their objective functions reflect human constraints, not only item similarity.",
    accent: "mint"
  },
  {
    title: "Gesture Recognition",
    period: "Jan 2025 - May 2025",
    image: "/images/project-gesture-recognition.png",
    problem: "Contactless worker-robot communication requires models that can interpret 3D skeletal gestures reliably.",
    approach: "Compared 2S-TCN, 2S-GCN, and Transformer Encoder architectures in PyTorch for skeletal gesture recognition.",
    technologies: ["PyTorch", "Deep learning", "Transformers", "3D skeletal data"],
    outcome: "Reached 79% testing accuracy for gesture classification.",
    learning: "Model architecture choices have to respect both temporal patterns and body-joint relationships.",
    accent: "violet"
  },
  {
    title: "Federated Histopathology Analysis",
    period: "Jan 2025 - May 2025",
    image: "/images/research-healthcare-ai.png",
    problem: "Healthcare AI needs accurate image classification without casually centralizing sensitive patient data.",
    approach: "Built a federated learning workflow with MobileNetV2 for colorectal histology image classification on CH-MNIST.",
    technologies: ["Federated learning", "MobileNetV2", "CH-MNIST", "Healthcare AI"],
    outcome: "Achieved 86.2% test accuracy while preserving the privacy-oriented learning setup.",
    learning: "Privacy constraints can be design inputs rather than obstacles to model development.",
    accent: "rose"
  },
  {
    title: "NYC Collision Dashboard",
    period: "Jan 2025 - May 2025",
    image: "/images/project-nyc-collision-dashboard.png",
    problem: "Public safety datasets can be hard to interpret without interactive tools that expose trends and hotspots.",
    approach: "Created an MVC web app using public APIs to help users explore NYC motor vehicle collision patterns.",
    technologies: ["MVC", "Public APIs", "Web app", "Data visualization"],
    outcome: "Delivered interactive insights designed to improve public safety awareness.",
    learning: "Strong analytics tools make civic data explorable without hiding uncertainty or context.",
    accent: "cyan"
  },
  {
    title: "Smart Crop Prediction System",
    period: "Aug 2024 - Dec 2024",
    image: "/images/project-smart-crop-prediction.png",
    problem: "Crop selection decisions benefit from soil-informed predictions that are explainable enough for practical use.",
    approach: "Compared Random Forest, SVM, and Naive Bayes models against soil-feature inputs.",
    technologies: ["Random Forest", "SVM", "Naive Bayes", "Machine learning"],
    outcome: "Achieved 91% accuracy for optimal crop prediction.",
    learning: "Classical machine learning remains powerful when features are grounded in a real decision context.",
    accent: "mint"
  },
  {
    title: "Execution Capacity Challenge",
    period: "Aug 2021 - Jan 2022",
    image: "/images/research-decision-intelligence.png",
    problem: "Enterprise teams needed to identify where workflow capacity could unlock major savings.",
    approach: "Used process mining tools to analyze enterprise workflows and presented recommendations to Celonis executives.",
    technologies: ["Process mining", "Enterprise analytics", "Celonis", "Presentation"],
    outcome: "Identified $8.4M in projected savings opportunities.",
    learning: "Process data can turn operational friction into a concrete executive decision case.",
    accent: "violet"
  },
  {
    title: "Digital Rental Audio System",
    period: "Mar 2021 - Aug 2021",
    image: "/images/project-digital-rental-audio.png",
    problem: "Rental audio equipment workflows needed stronger tracking across inventory, customers, and transactions.",
    approach: "Developed a VB.NET application with a SQL backend and CRUD operations for rental management.",
    technologies: ["VB.NET", "SQL", "CRUD", "Database design"],
    outcome: "Streamlined equipment tracking, inventory management, and customer transactions.",
    learning: "Good systems design begins with clear data relationships and everyday user workflows.",
    accent: "rose"
  }
];

export const education: EducationItem[] = [
  {
    school: "University of South Florida",
    credential: "MBA and M.S. in AI and Business Analytics",
    location: "Tampa, FL",
    period: "Expected May 2027",
    details: ["GPA: 3.96", "SnowPro Core Certification, Snowflake (2025)"]
  },
  {
    school: "Central Michigan University",
    credential: "Honors B.S.B.A. in Information Systems and HR",
    location: "Mount Pleasant, MI",
    period: "Dec 2022",
    details: ["GPA: 3.80", "Lean Six Sigma Green Belt (2021)", "Dow Award of Excellence (2021)"]
  }
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["Python", "SQL", "R", "JavaScript", "VB.NET"] },
  { title: "AI & ML", skills: ["PyTorch", "TensorFlow", "OpenAI", "Hugging Face", "Scikit-learn", "NLP", "RAG"] },
  { title: "Cloud & Data", skills: ["AWS", "Azure", "Firebase", "BigQuery", "MongoDB", "Snowflake"] },
  { title: "Visualization", skills: ["Power BI", "Tableau", "Excel", "Power Query", "Google Analytics"] },
  { title: "Product & Delivery", skills: ["Figma", "Lucidchart", "SharePoint", "Git", "Wrike", "SAP", "Jira"] }
];

export const leadership = [
  "President, International Student Organization: led 12 leaders and 25 volunteers across 35+ multicultural events.",
  "Vice President, SAP Student User Group: expanded employer partnerships and increased event attendance by 25-30%.",
  "Mock Interviewer, Career Development Center: conducted 100+ student interviews with constructive feedback.",
  "ERPSIM Competitor: won Flight Two with an 86% profit margin for BCBS in simulation."
];

export const awards = [
  "Dow Award of Excellence",
  "International Presidential Scholarship Recipient",
  "Academic Process Mining Fundamentals & Expert",
  "Ecosystem Summit Finisher",
  "College Positive Volunteer"
];

export const contactLinks = [
  { label: "Email", href: "mailto:chiphd2000@gmail.com", icon: Mail },
  { label: "GitHub", href: "https://github.com/chi-diep", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chi-diep", icon: Linkedin },
  { label: "Resume", href: "/Chi-Phuong-Diep-Resume.pdf", icon: FileText }
];
