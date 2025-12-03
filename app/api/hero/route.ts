import { NextResponse } from "next/server";
import type { HeroData } from "@/types/hero";

export async function GET() {
    const heroData: HeroData = {
        badge: "Full-Stack Developer",
        name: "Patrick Arganza",
        tagline:
            "Crafting full-stack web applications with the MERN stack. I specialize in building scalable, performant, and user-centric solutions that solve real-world problems.",
        achievements: [
            {
                title: "Level 1 - Hackathon Winner",
                description: "Recognized for innovation and execution",
                colorScheme: "primary",
            },
            {
                title: "Rank 30,000 in LeetCode",
                description: "Out of 5,000,000+ users",
                colorScheme: "accent",
            },
        ],
        techStack: [
            { name: "React" },
            { name: "Node.js" },
            { name: "MongoDB" },
            { name: "Express" },
            { name: "TypeScript" },
            { name: "Next.js" },
        ],
        socialLinks: [
            {
                platform: "github",
                url: "https://github.com/yourusername",
            },
            {
                platform: "linkedin",
                url: "https://linkedin.com/in/yourusername",
            },
            {
                platform: "email",
                url: "mailto:your.email@example.com",
            },
        ],
        floatingCards: [
            {
                title: "MERN Stack",
                description: "Full-stack web development",
                colorScheme: "primary",
                position: { top: "0", right: "0" },
                delay: 0,
            },
            {
                title: "API Development",
                description: "RESTful & GraphQL APIs",
                colorScheme: "accent",
                position: { top: "8rem", left: "0" },
                delay: 0.2,
            },
            {
                title: "Database Design",
                description: "MongoDB, PostgreSQL",
                colorScheme: "secondary",
                position: { bottom: "0", right: "3rem" },
                delay: 0.4,
            },
        ],
    };

    return NextResponse.json(heroData);
}

