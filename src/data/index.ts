import type { Profile } from "./types";
import { PROJECT as PROJECT_A } from "./projectsA";
import { PROJECT as PROJECT_B } from "./projectsB";

export const PROJECTS = [...PROJECT_A, ...PROJECT_B];

export const EXPERIENCE: {
  title: string; period: string; company: string; list: string[];
}[] = [
  {
    title: "Graduate Developer",
    period: "Sep 2025 — Present",
    company: "Fenergo, Dublin",
    list: [
      "Built and enhanced backend platform features for financial-crime compliance workflows (Transaction Monitoring) on a platform used by 15,000+ users.",
      "Delivered 8+ backend features and enhancements across 12+ production releases and 20+ enhancements, with 95% on-time delivery over 15+ sprint cycles.",
      "Investigated and resolved 30+ P2 production incidents through root-cause analysis and cross-team coordination, reducing average restoration time by 35%.",
      "Drove reliability work that helped sustain 99.9% application availability and reduce recurring production issues by 25%.",
      "Migrated 25+ projects, 3,500+ work items and 40+ engineering workflows from Jira to Azure DevOps with minimal disruption.",
      "Adopted Generative AI-assisted development, cutting implementation time 20% on selected tasks; won 1st place in the company-wide Generative AI Hackathon.",
    ],
  },
  {
    title: "Developer Associate / Backend Developer",
    period: "Jul 2022 — Aug 2023",
    company: "SAP Labs India, Bangalore",
    list: [
      "Built 25+ REST endpoints in ReasonML and SOAP endpoints in Java/Spring to integrate 33 SAP and non-SAP products.",
      "Owned one of four critical features — schema extensibility — covering 500+ customer requirements, extended across three entity-relationship models.",
      "Raised black-box test coverage from 46% to 73% with 20+ tests, and streamlined CI/CD using Git and Maven in a microservices architecture.",
      "Resolved 5+ complex issues through debugging; ran workshops to demonstrate the extensibility feature to the extended team.",
    ],
  },
  {
    title: "Full Stack Developer (Freelance)",
    period: "Nov 2024 — Sep 2025",
    company: "Freelance, Dublin",
    list: [
      "Created scalable services with Java Spring Boot and delivered cross-platform integrations.",
    ],
  },
  {
    title: "Software Developer / Intern",
    period: "Jan 2021 — Nov 2021",
    company: "Gilbarco Veeder-Root, Mumbai",
    list: [
      "Built a Python desktop application (Tkinter, SQLite, PyInstaller) that analysed point-of-sale logs with pandas and regular expressions.",
      "Developed an 85%-accuracy churn model over 10,000+ customers and improved forecast accuracy by 12% using an additive regression model.",
      "Assessed the impact of 20+ product features on customer behaviour and revenue through uplift modelling.",
    ],
  },
  {
    title: "Placement Coordinator / Internship Coordinator",
    period: "2020 — 2022",
    company: "National Institute of Technology Kurukshetra",
    list: [
      "Supported placement drives, corporate relations, and internship coordination across campus recruitment.",
    ],
  },
];

export const SKILLS = {
  languages: ["Java", "Python", "ReasonML", "TypeScript", "JavaScript", "React.js", "Node.js"],
  frameworks: ["Spring Boot", "Spring MVC", "Hibernate", "Django", "Flask", "REST/SOAP", "Java EE", "Microservices"],
  cloudDevops: ["AWS (ECS, Lambda, Fargate, CodePipeline, ELB)", "Docker", "Kubernetes", "GitLab CI/CD", "Jenkins"],
  databases: ["PostgreSQL", "MySQL", "SQLite", "SAP HANA"],
  tools: ["JUnit", "Maven", "SonarCloud", "Selenium", "Postman", "Kafka", "MQTT", "Hadoop", "Grafana", "BeautifulSoup", "PyInstaller", "Tkinter", "SAP ERP"],
  practices: ["Domain-Driven Design", "Agile", "Observability", "Code review", "Black-box testing"],
};

export const CERTIFICATIONS = [
  "AWS Certified Solutions Architect – Associate",
  "Fenergo Fundamentals Product Certification and Hands-On Workshop",
  "Data Science & Machine Learning Complete Course",
];

export const EDUCATION = [
  { degree: "MSc in Cloud Computing (Computer Engineering)", school: "National College of Ireland", period: "Sep 2023 — Apr 2025", note: "Thesis: Federated Machine Learning in Industrial IoT" },
  { degree: "BEng in Computer Engineering", school: "National Institute of Technology Kurukshetra", period: "2018 — 2022", note: "Elected Class Representative, MSc Cloud Computing (2023–2024)" },
];

export const PROFILE: Profile = {
  name: "Ankitha Nelaturi",
  role: "Software & Cloud Engineer",
  timezone: "Dublin, Ireland",
  email: "nelaturiankitha@gmail.com",
  phone: "+353 89 267 2896",
  linkedin: "linkedin.com/in/ankitha-nelaturi-0362b9189",
  tagline:
    "Backend and full-stack engineer building production-grade Java/Spring Boot and Python services on AWS — financial-crime compliance, API integrations, and incident-driven reliability.",
  summary:
    "Backend software engineer with 2+ years building production-grade microservices and REST/SOAP APIs on AWS. Owned 30+ P2 production incidents end to end, sustaining 99.9% availability and cutting restoration time 35%. MSc in Cloud Computing; AWS Certified Solutions Architect – Associate.",
};