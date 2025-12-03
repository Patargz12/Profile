export interface Achievement {
  title: string;
  description: string;
  colorScheme: "primary" | "accent" | "secondary";
}

export interface TechStack {
  name: string;
}

export interface SocialLink {
  platform: "github" | "linkedin" | "email";
  url: string;
}

export interface FloatingCardData {
  title: string;
  description: string;
  colorScheme: "primary" | "accent" | "secondary";
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  delay: number;
}

export interface HeroData {
  badge: string;
  name: string;
  tagline: string;
  achievements: Achievement[];
  techStack: TechStack[];
  socialLinks: SocialLink[];
  floatingCards: FloatingCardData[];
}

