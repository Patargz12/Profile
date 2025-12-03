export interface WorkExperience {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface WorkExperienceData {
  experiences: WorkExperience[];
}

