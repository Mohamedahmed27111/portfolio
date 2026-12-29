// Everything written on the page lives here. Change this file, not the design.
import { siteEmail } from "@/lib/site";

export type Picture = { src: string; alt: string };

export type Project = {
  name: string;
  role: string;
  text: string;
  tags: string[];
  images: Picture[];
  live?: string;
  code?: string;
};

export type Job = { title: string; when: string; text: string };

export const content = {
  name: "Mohamed Ahmed",
  role: "full-stack engineer",
  plate: { letters: ["م", "ح", "م", "د"], digits: ["٢", "٠", "٢", "٥"] },
  intro:
    "I'm a full-stack software engineer in Cairo. I build web apps with React, Next.js, Node.js and PostgreSQL, and I'm open to remote work.",

  about: "I like working on both sides of an app. I make the screens, then the API and the database that feed them.",
  highlight: "both sides of an app.",

  band: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Express", "Python", "FastAPI"],

  skills: [
    { title: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "SCSS"] },
    { title: "Back end", items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "SQL", "Firebase", "REST", "JWT", "Payment gateways"] },
    { title: "Computer vision", items: ["Python", "YOLOv9", "OpenCV", "PaddleOCR", "EasyOCR"] },
    { title: "Tools", items: ["Git", "GitHub", "Vercel", "CI/CD", "Postman", "Jest", "Agile and Scrum"] },
  ],

  process: [
    { title: "Ask first", text: "I ask who will use it and what they need to get done." },
    { title: "Design", text: "I design the screens before I write the code." },
    { title: "Front end", text: "I build the pages in React and Next.js and check them on a phone as well as a laptop." },
    { title: "Back end", text: "Then the API and the database behind those pages." },
    { title: "Ship and fix", text: "I put it online, hear what people say and fix what bothered them." },
  ],

  // To add a project: copy one block, change it, and put its picture in public/projects/.
  // Leave out "live" or "code" if there is none. Several pictures play as a slideshow.
  projects: [
    {
      name: "Commuter",
      role: "I did the design, front end and back end at CEPAC",
      text: "People book a private or shared ride around Greater Cairo. Passengers, drivers and admins each have their own portal, and payments are checked on the server.",
      tags: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
      images: [{ src: "/projects/commuter.png", alt: "Commuter home page" }],
      live: "https://commuter.site/",
    },
    {
      name: "Arabic Plate Recognition",
      role: "Graduation project (A+). I led a team of 6",
      text: "It reads Egyptian number plates for a parking system and a compound gate. Accuracy was 96%.",
      tags: ["YOLOv9", "PaddleOCR", "FastAPI", "React"],
      images: [
        { src: "/projects/dash.jpg", alt: "Parking dashboard" },
        { src: "/projects/scanning.jpg", alt: "Scanning a car photo" },
        { src: "/projects/result.jpg", alt: "Recognised plate in the form" },
        { src: "/projects/history.jpg", alt: "Parking records" },
        { src: "/projects/admin.jpg", alt: "Compound gate access requests" },
      ],
      code: "https://github.com/Mohamedahmed27111/Graduation-Project",
    },
    {
      name: "IELTS Studio",
      role: "Personal project",
      text: "A site for IELTS practice: 500 vocabulary words with flashcards, 24 reading passages and a timed reading test.",
      tags: ["HTML", "CSS", "JavaScript"],
      images: [{ src: "/projects/ielts.jpg", alt: "IELTS Studio vocabulary screen" }],
      live: "https://ielts-jade-omega.vercel.app/",
      code: "https://github.com/Mohamedahmed27111/IELTS",
    },
    {
      name: "MovieMaze",
      role: "Personal project",
      text: "Look up films, including what's trending, top rated and coming soon. The data comes from the TMDb API.",
      tags: ["React", "React Router", "TMDb API"],
      images: [{ src: "/projects/moviemaze.png", alt: "MovieMaze home page" }],
      live: "https://movie-maze-delta.vercel.app/",
      code: "https://github.com/Mohamedahmed27111/Movie-Maze",
    },
    {
      name: "Mercedes-AMG F1",
      role: "Personal project",
      text: "A landing page about the Formula 1 team. I styled it in SCSS and named the classes with BEM.",
      tags: ["React", "SCSS", "BEM"],
      images: [{ src: "/projects/mercedes-amg.png", alt: "Mercedes-AMG landing page" }],
      live: "https://mercedes-amg-seven.vercel.app/",
      code: "https://github.com/Mohamedahmed27111/Mercedes-AMG",
    },
  ] satisfies Project[] as Project[],

  experience: [
    {
      title: "Software Engineer, CEPAC",
      when: "November 2025 to now",
      text: "I build React and Next.js screens and Node.js and Express APIs, with PostgreSQL and online payments.",
    },
    {
      title: "Data Labeling Annotator, MICRO Engineering",
      when: "October 2024 to April 2025",
      text: "I labeled LiDAR scans and images.",
    },
    {
      title: "Front-End Intern, WebStdy",
      when: "May to August 2024",
      text: "400 hours of front-end training, working with Tailwind and REST APIs.",
    },
    {
      title: "B.Sc. Computer Science, Future Academy",
      when: "2021 to 2025",
      text: "I graduated with a Very Good grade. I also took a Full Stack Diploma at Instant Software Solutions and was on the GDSC core team.",
    },
  ] satisfies Job[] as Job[],

  certificates: [
    { name: "Full Stack Diploma, 180 hours (December 2023)", href: "https://drive.google.com/file/d/1vyd7hdtVWnaLf5Uxf3uhtTYEpo_jGRLQ/view" },
    { name: "Front-end training at WebStdy (August 2024)", href: "https://drive.google.com/file/d/1Df3btKVQQyieBk9Dp3U1LCDrG5tj3kQ-/view" },
    { name: "GDSC core team (2023 to 2024)", href: "https://drive.google.com/file/d/1TE3m3Mob_HIuYSoeF2AiuLVsbj-MCUbN/view" },
  ],

  languages: "Arabic (native) and English (professional working level).",

  contact: {
    text: "If you have a role that fits, send me a time for a call or an interview. I'd like the chance to show you what I can do.",
    email: siteEmail,
    phone: "+20 100 659 0914",
    cv: "/Mohamed_Ahmed_CV.pdf?v=2026-12",
    github: "https://github.com/Mohamedahmed27111",
    linkedin: "https://www.linkedin.com/in/mohamed-ahmed-1b036527b/",
    city: "Cairo",
  },
};
