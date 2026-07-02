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
    title: 'Piedra Natural Premium | Selección Comercial y Obra Real',
    description: 'Piedra natural para proyectos comerciales. Selección cuidada, inspección directa y contacto sin intermediarios. Materiales en familias blancas, oscuras, madera y exóticas.',
  },
  materials: {
    title: 'Catálogo de Materiales | Familias de Piedra Natural',
    description: 'Explora nuestras familias de piedra natural: blancos, oscuros, madera y exóticos. Cada familia con materiales específicos, galerías e información técnica.',
  },
  about: {
    title: 'Nosotros | Criterio Comercial y Confianza',
    description: 'Conoce nuestro proceso de selección, inspección y acabado. Trabajamos para que tu elección de piedra dependa de contexto real, no solo de fotos.',
  },
  projects: {
    title: 'Proyectos Instalados | Obra Real en Piedra Natural',
    description: 'Galería de instalaciones completadas en cocinas, baños, fachadas y pisos. Evidencia visual de calidad, escala y comportamiento del material.',
  },
  contact: {
    title: 'Contacto Directo | WhatsApp, Teléfono y Formulario',
    description: 'Contacta por WhatsApp para disponibilidad y acabados, por teléfono para asesoría comercial, o envía un formulario con los detalles de tu proyecto.',
  },
} satisfies Record<string, PageMeta>;
