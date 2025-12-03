import { NextResponse } from "next/server";
import type { OverviewData } from "@/types/overview";

export async function GET() {
    const overviewData: OverviewData = {
        sectionTitle: "Me",
        sectionSubtitle:
            "A passionate developer with a strong foundation in full-stack development and competitive programming.",
        mainProfile: {
            image: "/software-engineer-placeholder.jpg",
            imageAlt: "Software Engineer",
            title: "Software Engineer",
            subtitle: "JavaScript & Full-Stack Specialist",
            description:
                "Proficient in modern JavaScript frameworks and libraries including React, Node.js, and Express. Experienced in building scalable full-stack applications with clean, maintainable code and best practices.",
        },
        achievements: [
            {
                type: "leetcode",
                badges: [
                    {
                        src: "/leetcode-badge-placeholder.jpg",
                        alt: "LeetCode Badge 1",
                    },
                    {
                        src: "/leetcode-badge-placeholder.jpg",
                        alt: "LeetCode Badge 2",
                    },
                ],
                title: "LeetCode Rank",
                subtitle: "Top 30,000 out of 5,000,000+ users",
                description:
                    "Achieved a competitive ranking in the top 0.6% of LeetCode users through consistent problem-solving. Demonstrated strong algorithmic thinking, data structure expertise, and dedication to continuous improvement.",
                transitionDelay: "150ms",
            },
            {
                type: "hackathon",
                badges: [
                    {
                        src: "/hackathon-badge-placeholder.jpg",
                        alt: "Hackathon Badge 1",
                    },
                    {
                        src: "/hackathon-badge-placeholder.jpg",
                        alt: "Hackathon Badge 2",
                    },
                ],
                title: "Hackathon Winner",
                subtitle: "Level 1 Hackathon Champion",
                description:
                    "Built an innovative full-stack solution under time constraints. Showcased rapid prototyping skills, teamwork, technical execution, and the ability to deliver a polished product in a competitive environment.",
                transitionDelay: "300ms",
            },
        ],
    };

    return NextResponse.json(overviewData);
}

