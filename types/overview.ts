export interface MainProfile {
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface BadgeImage {
  src: string;
  alt: string;
}

export interface AchievementCard {
  type: "leetcode" | "hackathon";
  badges: BadgeImage[];
  title: string;
  subtitle: string;
  description: string;
  transitionDelay: string;
}

export interface OverviewData {
  sectionTitle: string;
  sectionSubtitle: string;
  mainProfile: MainProfile;
  achievements: AchievementCard[];
}

