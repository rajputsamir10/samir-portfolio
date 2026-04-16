import {
  AchievementItem,
  ExperienceItem,
  LeadershipItem,
  NavLink,
  ProjectItem,
  ResumeLink,
  SkillCategory,
  SocialItem,
  StatItem,
  TimelineItem,
} from "@/types";

export const navLinks: NavLink[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "ncc", label: "NCC Journey", href: "#ncc" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const stats: StatItem[] = [
  { label: "CGPA", value: "7.5" },
  { label: "Current Semester", value: "6th" },
  { label: "NCC Rank", value: "Senior Under Officer" },
  { label: "Cadets Managed", value: "590-600" },
];

export const timeline: TimelineItem[] = [
  {
    year: "May 2024",
    title: "All India NCC Trekking Expedition (Himtrek III)",
    detail:
      "Completed Himtrek III at Rampur Bushahar and demonstrated endurance, teamwork, and leadership under pressure.",
  },
  {
    year: "Sep 2024",
    title: "ATC-92, Ghudda",
    detail:
      "Attended Annual Training Camp and gained advanced military training with tactical field exposure.",
  },
  {
    year: "Sep-Oct 2024",
    title: "Army Attachment Camp, Meerut Cantt",
    detail:
      "Completed 12-day military attachment at RVC Centre and College as a Sergeant under Remount and Veterinary Corps.",
  },
  {
    year: "Apr-Aug 2025",
    title: "Frontend Developer and UI/UX Designer",
    detail:
      "Worked at Saint Sita Ram Innovation Lab to deliver Fuel and Charge app interfaces and the SSR API Platform SaaS frontend.",
  },
  {
    year: "Jun 2025",
    title: "EBSB Camp, Rishikesh",
    detail:
      "Represented the squadron at Ek Bharat Shreshtha Bharat Camp and received exemplary conduct remarks.",
  },
  {
    year: "Oct 2025",
    title: "Camp Senior at ATC-93",
    detail:
      "Managed 590-600 cadets and supervised daily operations, training coordination, and discipline.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Saint Sita Ram Innovation Lab",
    role: "Frontend Developer and UI/UX Designer",
    duration: "Apr 2025 - Aug 2025",
    highlights: [
      "Designed UI/UX for Fuel and Charge Android App with Jetpack Compose and XML.",
      "Implemented UPI validation and QR code generation for seamless user flow.",
      "Built SSR API Platform as a live SaaS app with frontend interfaces and API subscription journeys.",
      "Completed 1 month of training plus 3 months of project execution.",
    ],
    techStack: ["Jetpack Compose", "XML", "UI/UX", "SaaS Frontend"],
  },
  {
    company: "Personify",
    role: "AI Intern",
    duration: "2024",
    highlights: [
      "Gained practical exposure to AI applications in a product environment.",
      "Worked with data handling pipelines and machine learning fundamentals.",
    ],
    techStack: ["AI Applications", "Data Pipelines", "ML Fundamentals"],
  },
];

export const leadership: LeadershipItem[] = [
  {
    title: "Secretary and Former Team Lead (Design and Content)",
    organization: "University Placement Committee, MRSPTU",
    summary:
      "Facilitated placement drives, strengthened industry connections, and led design-content coordination.",
  },
  {
    title: "Vice President",
    organization: "Students Organising Committee, TARANNUM Fest",
    summary:
      "Led planning and cross-department execution for annual technical and cultural university events.",
  },
  {
    title: "Convener",
    organization: "Discipline Committee, TARANNUM Fest 2025",
    summary:
      "Oversaw discipline and event conduct with a large volunteer team through full fest operations.",
  },
  {
    title: "Executive Member",
    organization: "Creative Flair, MRSPTU",
    summary:
      "Organised Creative Flair '25 inter-school literary and fine arts competition.",
  },
  {
    title: "Webcaster",
    organization: "Lok Sabha General Elections 2024, District Election Office",
    summary:
      "Managed live webcasting operations for transparent monitoring across assigned polling stations.",
  },
  {
    title: "Class Representative",
    organization: "MRSPTU",
    summary:
      "Worked as liaison between students and faculty for academic and administrative issue resolution.",
  },
  {
    title: "Member",
    organization: "Civil Defence Organisation, Government of India",
    summary:
      "Contributing to civil preparedness and community safety initiatives.",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Programming and Frameworks",
    items: [
      { name: "Java" },
      { name: "Kotlin" },
      { name: "XML" },
      { name: "Jetpack Compose" },
      { name: "Django" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    category: "Tools and Platforms",
    items: [
      { name: "GitHub" },
      { name: "Git" },
      { name: "Canva" },
    ],
  },
  {
    category: "Core Areas",
    items: [
      { name: "Android Development" },
      { name: "API Integration" },
      { name: "UI/UX Design" },
      { name: "SaaS Product Frontend" },
      { name: "Leadership" },
      { name: "Team Collaboration" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Fuel and Charge Android Application",
    category: "mobile",
    description:
      "Designed user interface flows using Jetpack Compose and XML, including UPI validation and QR code generation.",
    image: "/window.svg",
    techStack: ["Kotlin", "Jetpack Compose", "XML", "UPI Validation"],
    githubUrl: "https://github.com/rajputsamir10",
  },
  {
    title: "SSR API Platform",
    category: "web",
    description:
      "Built a live SaaS web product frontend from the ground up with user flows, API subscription UX, and client onboarding interfaces.",
    image: "/globe.svg",
    techStack: ["Frontend Frameworks", "UI/UX", "SaaS Workflows"],
    githubUrl: "https://github.com/rajputsamir10",
  },
  {
    title: "Personify AI Internship Work",
    category: "ai",
    description:
      "Worked on AI application exposure, data handling pipelines, and machine learning fundamentals within a product setup.",
    image: "/file.svg",
    techStack: ["AI Applications", "Data Pipelines", "ML Fundamentals"],
  },
];

export const achievements: AchievementItem[] = [
  { title: "Alpha Grade (Highest) NCC B Certificate", issuer: "NCC", year: "2025" },
  {
    title: "Deloitte Forage Data Analytics and Python Job Simulation",
    issuer: "Forage",
    year: "2025",
  },
  { title: "1st Position, University Debate Competition", issuer: "University", year: "2025" },
  {
    title: "1st Position, Website Development Competition",
    issuer: "University",
    year: "2025",
  },
  { title: "EXPA International Cadet Program, Rishikesh", issuer: "NCC", year: "2025" },
  {
    title: "LinkedIn and Resume Building Workshop",
    issuer: "MRSPTU",
    year: "2025",
  },
];

export const socialLinks: SocialItem[] = [
  { label: "GitHub", href: "https://github.com/rajputsamir10" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samir10" },
  { label: "Email", href: "mailto:samirsingh6010@gmail.com" },
];

export const resumeLinks: ResumeLink[] = [
  { label: "Resume - SDE", href: "/assets/resume/samir-resume-sde.pdf" },
  { label: "Resume - General", href: "/assets/resume/samir-resume-general.pdf" },
  { label: "Resume - Main", href: "/assets/resume/samir-resume.pdf" },
];

export const personal = {
  name: "Samir Singh",
  title: "Tech Aficionado | BCA Student | Defence and Tech Aspirant",
  education:
    "Bachelor of Computer Applications (2023-2026) | Maharaja Ranjit Singh Punjab Technical University, Bathinda | CGPA 7.5 | 6th Semester",
  bio: "Motivated and disciplined BCA student with hands-on experience in Android and web development, AI applications, and data analytics.",
  objective:
    "Seeking opportunities in tech, defence, or government sectors where technical acumen and leadership converge.",
  contactEmail: "samirsingh6010@gmail.com",
  phone: "+91 6284220744",
  location: "Bathinda, Punjab",
};
