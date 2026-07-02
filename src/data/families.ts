import { images } from '@/lib/images';

export type FamilySlug = 'whites' | 'darks' | 'wood' | 'exotic';

export type Family = {
  slug: FamilySlug;
  name: string;
  description: string;
  image: string;
  accent: string;
};

export const families: Family[] = [
  {
    slug: 'whites',
    name: 'Blancos',
    description: 'Veining suave, luz clara y una presencia tranquila para interiores premium.',
    image: images.families.whites[0],
    accent: 'Luminosa y atemporal',
  },
  {
    slug: 'darks',
    name: 'Oscuros',
    description: 'Tonos intensos y dramáticos para proyectos que buscan más contraste.',
    image: images.families.darks[0],
    accent: 'Profunda y sobria',
  },
  {
    slug: 'wood',
    name: 'Madera',
    description: 'Lectura cálida y arquitectónica con una textura menos fría que el mármol clásico.',
    image: images.families.wood[0],
    accent: 'Cálida y envolvente',
  },
  {
    slug: 'exotic',
    name: 'Exóticos',
    description: 'Piezas de mayor carácter visual para proyectos que requieren una declaración material más audaz.',
    image: images.families.exotic[0],
    accent: 'Statement material',
  },
];

export const familyBySlug = Object.fromEntries(families.map((family) => [family.slug, family])) as Record<FamilySlug, Family>;
