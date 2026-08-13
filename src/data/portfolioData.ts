import { Project, Experience, Skill, PersonalInfo } from "../types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Desktop Voice Assistant",
    description:
      "A voice-controlled desktop assistant that can perform various tasks like opening applications, searching the web, and managing files.",
    technologies: ["Python", "Speech Recognition", "Text-to-Speech"],
    // githubUrl: "https://github.com/username/voice-assistant",
    // liveUrl: "https://voice-assistant-demo.com",
  },
  {
    id: 2,
    title: "Healthcare Data Management System",
    description: "A system for managing healthcare data and patient records.",
    technologies: ["React.js", "Firebase", "Tailwind CSS", "Node.js"],
  },
  {
    id: 3,
    title: "AI-Powered Resume Tailoring Platform",
    description:
      "Built and deployed a full-stack AI web application that generates tailored resumes, ATS compatibility scores, side-by-side diffs, and cover letters from a job description in seconds, leveraging Groq's Llama 3.3 70B LLM API for real-time inference.",
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Groq LLM API"],
    githubUrl: "https://github.com/sheetal322/AI-Powered-Resume-Tailor",
    liveUrl:
      "https://ats-checker-k1h8c9lke-sheetalgaurhts-3486s-projects.vercel.app/",
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Jr Software Engineer",
    company: "Canvas Craft Media",
    location: "Mohali, India",
    startDate: "August 2023",
    endDate: "Present",
    description: [
      "Built full-stack web applications using Laravel and React.js, improving performance and reducing load times by 40%.",
      "Designed and managed relational databases to optimize data storage and retrieval efficiency.",
      "Troubleshot and resolved complex issues to maintain high-performance and reliable web applications.",
      "Collaborated in agile teams using Jira, Git, and Amazon Web Services, with experience in CI/CD deployment pipelines.",
    ],
    technologies: [
      "React.js",
      "Laravel",
      "AWS",
      "MySQL",
      "HTML",
      "CSS",
      "Databricks",
    ],
  },
  {
    id: 2,
    title: "Backend Developer Trainee",
    company: "Bright Roots Software Solutions Pvt. Ltd.",
    location: "Mohali, India",
    startDate: "July 2023",
    endDate: "August 2023",
    description: [
      "Developed and implemented RESTful APIs, integrating them with databases, and creating dynamic front-end pages.",
      "Demonstrated proficiency in Node Js, SQL, and HTML/CSS, along with expertise in Bootstrap and React.js.",
      "Enhanced system performance by designing user-friendly solutions that improved the user experience, increasing user satisfaction scores by 15% and reducing error rates by 20%",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
  },
];

export const skills: Skill[] = [
  { name: "React.js", category: "Frontend" },
  { name: "TypeScript", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Node.js", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  { name: "HTML/CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "Python", category: "Languages" },
  { name: "MySQL", category: "Database" },
  { name: "Git", category: "Tools" },
  { name: "Jira", category: "Tools" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Databricks", category: "Cloud" },
];

export const personalInfo: PersonalInfo = {
  name: "Sheetal Gaur",
  title: "Jr Software Engineer",
  email: "sheetalgaur322@gmail.com",
  about: `I am a coding enthusiast who enjoys turning complex problems into simple, efficient solutions and building products that are fast, reliable, and user-friendly. 
    I'm passionate about creating efficient, scalable solutions that solve real-world problems. My journey in software development has
    taught me the importance of clean code, user-centric design, and continuous learning.`,
  github: "https://github.com/sheetal322",
  linkedin: "https://linkedin.com/in/sheetalgaur",
};
