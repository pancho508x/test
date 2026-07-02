import type { FamilySlug } from '@/data/types';

export const ROUTES = {
  home: '/',
  materials: '/materiales',
  about: '/nosotros',
  projects: '/proyectos',
  contact: '/contacto',
  family: (familySlug: FamilySlug) => `/materiales/${familySlug}`,
  material: (familySlug: FamilySlug, materialSlug: string) => `/materiales/${familySlug}/${materialSlug}`,
} as const;
