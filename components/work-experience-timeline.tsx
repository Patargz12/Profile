"use client";

import { useState, useEffect } from "react";
import { Timeline } from "@/components/ui/timeline";
import type { WorkExperienceData } from "@/types/work-experience";

export function WorkExperienceTimeline() {
  const [workData, setWorkData] = useState<WorkExperienceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWorkExperienceData();
  }, []);

  const fetchWorkExperienceData = async () => {
    try {
      const response = await fetch("/api/work-experience");
      const data: WorkExperienceData = await response.json();
      setWorkData(data);
    } catch (error) {
      console.error("Failed to fetch work experience data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !workData) {
    return (
      <section className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted-foreground">Loading...</div>
      </section>
    );
  }

  const timelineData = workData.experiences.map((exp) => ({
    title: exp.title,
    content: (
      <div>
        <p className="text-white font-semibold text-lg mb-2">{exp.company}</p>
        <p className="text-muted-foreground text-sm mb-4">{exp.period}</p>
        <ul className="space-y-2">
          {exp.responsibilities.map((responsibility, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-accent flex-shrink-0">•</span>
              <span className="text-muted-foreground text-sm">
                {responsibility}
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  return <Timeline data={timelineData} />;
}
