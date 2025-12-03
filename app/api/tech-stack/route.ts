import { NextResponse } from "next/server";
import type { TechStackData } from "@/types/tech-stack";

export async function GET() {
  const techStackData: TechStackData = {
    sectionTitle: "Tech Stack",
    sectionSubtitle:
      "A comprehensive collection of technologies and tools I use to build innovative solutions",
    mainCategories: [
      {
        title: "Frontend Development",
        subtitle: "Building responsive and interactive user interfaces",
        technologies: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "TypeScript",
          "ReactJS",
          "NextJS",
          "NuxtJS",
          "TailwindCSS",
        ],
        color: "from-blue-500 to-cyan-500",
        icon: "🎨",
      },
      {
        title: "Backend Development",
        subtitle: "Server-side applications and API development",
        technologies: [
          "PHP",
          "Python",
          "Node.js",
          "Laravel",
          "Express.js",
          "RESTful API",
          "GraphQL",
        ],
        color: "from-purple-500 to-pink-500",
        icon: "⚙️",
      },
      {
        title: "Mobile & Cross-platform",
        subtitle: "Native and cross-platform mobile applications",
        technologies: ["React Native", "Flutter", "Ionic"],
        color: "from-green-500 to-emerald-500",
        icon: "📱",
      },
      {
        title: "Databases",
        subtitle: "Data storage and management solutions",
        technologies: ["MySQL", "MongoDB", "NoSQL", "Supabase"],
        color: "from-orange-500 to-red-500",
        icon: "🗄️",
      },
      {
        title: "Developer Tools & DevOps",
        subtitle: "Development workflow and deployment",
        technologies: [
          "Git",
          "GitHub",
          "GitLab",
          "VS Code",
          "Postman",
          "Figma",
          "Vite",
          "Webpack",
          "Vercel",
          "CI/CD",
        ],
        color: "from-indigo-500 to-blue-500",
        icon: "🛠️",
      },
      {
        title: "AI & Machine Learning",
        subtitle: "Artificial Intelligence and advanced algorithms",
        technologies: [
          "TensorFlow",
          "OpenCV",
          "CNN Algorithm",
          "Neural Networks",
          "Computer Vision",
        ],
        color: "from-violet-500 to-purple-500",
        icon: "🤖",
      },
    ],
    additionalCategories: [
      {
        title: "Core Computer Science",
        description: "Fundamental concepts and principles",
        items: [
          "OOP",
          "MVC",
          "Data Structures",
          "Algorithms",
          "Linux",
          "Ubuntu",
          "Agile",
          "Scrum",
        ],
      },
      {
        title: "No-Code & Visual Development",
        description: "Visual development and content management",
        items: [
          "WordPress",
          "Webflow",
          "Elementor",
          "Beaver Builder",
          "Colibri",
          "Wix",
        ],
      },
    ],
  };

  return NextResponse.json(techStackData);
}

