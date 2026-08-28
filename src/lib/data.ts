import type { IconType } from "react-icons";
import {
  SiSharp,
  SiPython,
  SiTypescript,
  SiJavascript,
  SiKotlin,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiDotnet,
  SiCloudflareworkers,
  SiPostman,
  SiDocker,
  SiGit,
  SiMysql,
  SiFirebase,
  SiMongodb,
  SiSqlite,
  SiJsonwebtokens,
} from "react-icons/si";
import { TbSql, TbApi } from "react-icons/tb";
import { LuCloud, LuBug, LuBinary } from "react-icons/lu";
import { FaAws } from "react-icons/fa6";

export const personal = {
  name: "Elliot Damarjian",
  title: "Software Developer",
  email: "elliotdamarjian@gmail.com",
  phone: "+1 801 722 4291",
  linkedin: "https://www.linkedin.com/in/elliot-damarjian-815536a5/",
  github: "https://github.com/ElliotDamarjian",
  summary:
    "I'm a software developer with experience building full-stack and backend systems using C#, Python, TypeScript, and Kotlin. Focused on designing scalable APIs, clean architecture, and efficient data-driven applications. Experienced working across web, mobile, and cloud-integrated systems, with a strong emphasis on backend development, performance, and maintainability.",
};

export type Skill = {
  name: string;
  icon: IconType;
  color: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "C#", icon: SiSharp, color: "#A179DC" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
      { name: "C++", icon: SiCplusplus, color: "#659AD2" },
      { name: "SQL", icon: TbSql, color: "#14B8A6" },
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#E5E5E5" },
      { name: "ASP.NET Core", icon: SiDotnet, color: "#8A63F2" },
      { name: "Cloudflare Workers", icon: SiCloudflareworkers, color: "#F38020" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4DA3D4" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQLite", icon: SiSqlite, color: "#38BDF8" },
    ],
  },
  {
    title: "Concepts",
    skills: [
      { name: "Cloud Services", icon: LuCloud, color: "#38BDF8" },
      { name: "Debugging", icon: LuBug, color: "#F87171" },
      { name: "REST APIs", icon: TbApi, color: "#34D399" },
      { name: "JWT Authentication", icon: SiJsonwebtokens, color: "#FB7185" },
      { name: "Data Structures & Algorithms", icon: LuBinary, color: "#FBBF24" },
    ],
  },
];

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "EchoView LLC",
    role: "Software Engineer",
    period: "Sep 2025 — Present",
    location: "Orem, Utah, United States",
    points: [
      "Build and maintain a cross-platform project management platform (React Native, TypeScript, Firebase, Next.js) spanning web and mobile.",
      "Integrate third-party services and cloud functionality via Cloudflare Workers to extend the platform's capabilities.",
      "Redesigned the media upload pipeline, cutting upload volume and lifting upload performance by 40%.",
    ],
    tech: ["React Native", "TypeScript", "Firebase", "Next.js", "Cloudflare Workers"],
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  color: string;
  link?: string;
};

export const projects: Project[] = [
  {
    name: "Satellite Tracker",
    description:
      "Real-time satellite tracking on a 3D globe — SGP4 orbital propagation from live CelesTrak TLE data in a C# API, rendered with CesiumJS. Includes satellite search, geolocation-based visibility and pass predictions, and side-by-side orbital comparison.",
    tech: ["C#", "ASP.NET Core", "TypeScript", "Next.js", "CesiumJS"],
    color: "#38BDF8",
    link: "https://satellites.elliotdamarjian.com",
  },
  {
    name: "Weather Data Analyzer",
    description:
      "A data-analysis sandbox for structured weather datasets, built to keep exploring new techniques over time. Pipelines handle filtering, aggregation, and trend detection, and clustering surfaces patterns and anomalies across environmental conditions.",
    tech: ["Python", "Clustering", "Pandas", "Matplotlib"],
    color: "#FFD43B",
  },
  {
    name: "Personal Book List App",
    description:
      "A native Android app for managing books by category and rating, with multi-screen navigation, a RecyclerView UI, and persistent local storage via SQLite.",
    tech: ["Kotlin", "SQLite", "Android"],
    color: "#7F52FF",
  },
  {
    name: "Expense Tracking Application",
    description:
      "A RESTful API for tracking personal income and expenses — full CRUD, categorized spending, and monthly aggregation endpoints, backed by a SQL Server schema and secured with JWT auth.",
    tech: ["C#", "ASP.NET Core", "SQL Server", "JWT"],
    color: "#61DAFB",
  },
];

export const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
