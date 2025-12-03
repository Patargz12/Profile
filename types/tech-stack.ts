export interface Technology {
  name: string;
}

export interface TechCategory {
  title: string;
  subtitle: string;
  technologies: string[];
  color: string;
  icon: string;
}

export interface AdditionalCategory {
  title: string;
  description: string;
  items: string[];
}

export interface TechStackData {
  sectionTitle: string;
  sectionSubtitle: string;
  mainCategories: TechCategory[];
  additionalCategories: AdditionalCategory[];
}

