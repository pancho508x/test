export type FamilySlug = 'whites' | 'darks' | 'wood' | 'exotic';

export type MaterialSpec = {
  finish?: string;
  thickness?: string;
  slabSize?: string;
  availableFormats?: string;
  recommendedApplications?: string;
  indoor?: string;
  outdoor?: string;
  maintenance?: string;
  waterAbsorption?: string;
  origin?: string;
};

export type Material = {
  slug: string;
  name: string;
  family: FamilySlug;
  heroImage: string;
  edgeImage: string;
  description: string;
  applications: string[];
  gallery: string[];
  specs?: MaterialSpec;
};

export type Family = {
  slug: FamilySlug;
  name: string;
  description: string;
  image: string;
  accent: string;
};

export type Project = {
  slug: string;
  title: string;
  image: string;
  description: string;
};

export type BusinessStat = {
  value: string;
  label: string;
};

export type Business = {
  name: string;
  whatsappNumber: string;
  phone: string;
  address: string;
  hours: string;
  stats: BusinessStat[];
};

export type NavigationLink = {
  label: string;
  href: string;
};
