"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingCard } from "./floating-card";
import { CodeDisplay } from "./code-display";
import type { HeroData } from "@/types/hero";

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoaded(true);
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      const response = await fetch("/api/hero");
      const data: HeroData = await response.json();
      setHeroData(data);
    } catch (error) {
      console.error("Failed to fetch hero data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case "github":
        return <Github className="h-5 w-5" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5" />;
      case "email":
        return <Mail className="h-5 w-5" />;
      default:
        return null;
    }
  };

  if (isLoading || !heroData) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Column - Text Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isLoaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
                  {heroData.badge}
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Hi, I'm {heroData.name}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                {heroData.tagline}
              </p>
            </div>

            {/* Achievement Badges */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {heroData.achievements.map((achievement, index) => {
                const gradientClass =
                  index === 0
                    ? "from-primary/10 to-accent/10 border-primary/30 hover:border-primary/50"
                    : "from-accent/10 to-secondary/10 border-accent/30 hover:border-accent/50";
                const textColorClass =
                  index === 0 ? "text-primary" : "text-accent";

                return (
                  <div
                    key={index}
                    className={`px-6 py-4 rounded-lg bg-gradient-to-r ${gradientClass} border transition-colors`}
                  >
                    <p className={`text-sm font-semibold ${textColorClass}`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {achievement.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Tech Stack */}
            <div className="pt-8 space-y-4">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-3">
                {heroData.techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors text-sm font-medium text-foreground"
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {heroData.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target={link.platform !== "email" ? "_blank" : undefined}
                  rel={
                    link.platform !== "email"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="p-3 rounded-lg bg-card border border-border hover:border-primary/50 hover:bg-card/80 transition-all"
                  aria-label={link.platform}
                >
                  {getSocialIcon(link.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div
            className={`relative h-96 lg:h-full transition-all duration-1000 delay-300 ${
              isLoaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="absolute inset-0 space-y-4">
              {heroData.floatingCards.map((card, index) => {
                const colorClass =
                  card.colorScheme === "primary"
                    ? "text-primary"
                    : card.colorScheme === "accent"
                    ? "text-accent"
                    : "text-secondary";

                const positionStyle = {
                  ...(card.position.top && { top: card.position.top }),
                  ...(card.position.bottom && { bottom: card.position.bottom }),
                  ...(card.position.left && { left: card.position.left }),
                  ...(card.position.right && { right: card.position.right }),
                };

                return (
                  <FloatingCard
                    key={index}
                    delay={card.delay}
                    className="absolute max-w-xs"
                    style={positionStyle}
                  >
                    <div className="space-y-2">
                      <p className={`text-xs font-semibold ${colorClass}`}>
                        {card.title}
                      </p>
                      <p className="text-sm text-foreground">
                        {card.description}
                      </p>
                    </div>
                  </FloatingCard>
                );
              })}
            </div>

            {/* Code Display */}
            <div className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
              <CodeDisplay />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
