import type { NavigationLink } from '@/data/types';
import { ROUTES } from '@/data/routes';

export const primaryNav: readonly NavigationLink[] = [
  { label: 'Materiales', href: ROUTES.materials },
  { label: 'Nosotros', href: ROUTES.about },
  { label: 'Proyectos', href: ROUTES.projects },
  { label: 'Contacto', href: ROUTES.contact },
] as const;

export const socialLinks: readonly NavigationLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'Facebook', href: 'https://facebook.com/' },
  { label: 'TikTok', href: 'https://tiktok.com/' },
] as const;
