export const SITE_META = {
  brandName: 'Natural Stone',
  defaultDescription: 'Luxury natural stone marketing site',
} as const;

export type PageMeta = {
  title: string;
  description: string;
};

export const PAGE_META = {
  home: {
    title: 'Natural Stone | Marmol al mayoreo',
    description: 'Luxury natural stone website focused on WhatsApp conversion.',
  },
  materials: {
    title: 'Materiales | Natural Stone',
    description: 'Catalog index for stone families.',
  },
  about: {
    title: 'Nosotros | Natural Stone',
    description: 'Trust and origin page.',
  },
  projects: {
    title: 'Proyectos | Natural Stone',
    description: 'Project gallery page.',
  },
  contact: {
    title: 'Contacto | Natural Stone',
    description: 'Contact hub with WhatsApp, phone, and form.',
  },
} satisfies Record<string, PageMeta>;
