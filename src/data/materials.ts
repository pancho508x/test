import type { FamilySlug } from '@/data/families';

export type MaterialSpec = {
  finish?: string;
  thickness?: string;
  origin?: string;
  slabSize?: string;
  indoor?: string;
  outdoor?: string;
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

export const materials: Material[] = [
  {
    slug: 'carrara-selecto',
    name: 'Carrara Selecto',
    family: 'whites',
    heroImage: '/images/material-carrara-selecto-hero.png',
    edgeImage: '/images/material-carrara-selecto-edge.png',
    description: 'Blanco sereno con movimiento fino, pensado para espacios con mucha luz.',
    applications: ['Encimeras', 'Baños', 'Recubrimientos'],
    gallery: ['/images/material-carrara-selecto-hero.png', '/images/project-01-kitchen-island.png'],
    specs: { finish: 'Pulido', thickness: '2 cm', origin: 'Italia', indoor: 'Sí', outdoor: 'Con validación' },
  },
  {
    slug: 'carrara-venato',
    name: 'Carrara Venato',
    family: 'whites',
    heroImage: '/images/material-carrara-venato-hero.png',
    edgeImage: '/images/material-carrara-venato-edge.png',
    description: 'Una lectura más marcada de veta, limpia y arquitectónica.',
    applications: ['Pisos', 'Muros', 'Vanities'],
    gallery: ['/images/material-carrara-venato-hero.png', '/images/project-04-living-room-floor.png'],
    specs: { finish: 'Honed', thickness: '2 cm', origin: 'Italia', indoor: 'Sí' },
  },
  {
    slug: 'statuarietto',
    name: 'Statuarietto',
    family: 'whites',
    heroImage: '/images/material-statuarietto-hero.png',
    edgeImage: '/images/material-statuarietto-edge.png',
    description: 'Mayor contraste entre fondo y veta, sin perder la sensación de calma.',
    applications: ['Cocinas', 'Baños', 'Lobby'],
    gallery: ['/images/material-statuarietto-hero.png', '/images/project-07-hotel-lobby.png'],
  },
  {
    slug: 'blanco-gioia',
    name: 'Blanco Gioia',
    family: 'whites',
    heroImage: '/images/material-blanco-gioia-hero.png',
    edgeImage: '/images/material-blanco-gioia-edge.png',
    description: 'Brillo suave y lectura limpia para interiores de alto nivel.',
    applications: ['Encimeras', 'Fachadas interiores', 'Baños'],
    gallery: ['/images/material-blanco-gioia-hero.png', '/images/project-02-bathroom-vanity.png'],
    specs: { finish: 'Pulido', thickness: '2 cm', indoor: 'Sí' },
  },
  {
    slug: 'calacatta-macchia-vecchia',
    name: 'Calacatta Macchia Vecchia',
    family: 'whites',
    heroImage: '/images/material-calacatta-macchia-vecchia-hero.png',
    edgeImage: '/images/material-calacatta-macchia-vecchia-edge.png',
    description: 'Veta expresiva y luminosa para espacios con mayor intención visual.',
    applications: ['Muros protagonistas', 'Islas', 'Recepciones'],
    gallery: ['/images/material-calacatta-macchia-vecchia-hero.png', '/images/project-07-hotel-lobby.png'],
  },
  {
    slug: 'cartier-grey',
    name: 'Cartier Grey',
    family: 'darks',
    heroImage: '/images/material-cartier-grey-hero.png',
    edgeImage: '/images/material-cartier-grey-edge.png',
    description: 'Gris contenido con una presencia muy limpia, útil para piezas sobrias.',
    applications: ['Encimeras', 'Lavabos', 'Pisos'],
    gallery: ['/images/material-cartier-grey-hero.png', '/images/project-05-hand-touch-detail.png'],
    specs: { finish: 'Pulido', thickness: '2 cm', indoor: 'Sí', outdoor: 'Con validación' },
  },
  {
    slug: 'pietra-grey',
    name: 'Pietra Grey',
    family: 'darks',
    heroImage: '/images/material-pietra-grey-polished-hero.png',
    edgeImage: '/images/material-pietra-grey-edge.png',
    description: 'Uno de los grises más versátiles del catálogo, con dos lecturas de acabado.',
    applications: ['Baños', 'Cocinas', 'Revestimientos'],
    gallery: ['/images/material-pietra-grey-polished-hero.png', '/images/material-pietra-grey-matte-hero.png'],
    specs: { finish: 'Pulido / Mate', thickness: '2 cm', indoor: 'Sí' },
  },
  {
    slug: 'negro-marquina',
    name: 'Negro Marquina',
    family: 'darks',
    heroImage: '/images/material-negro-marquina-hero.png',
    edgeImage: '/images/material-negro-marquina-edge.png',
    description: 'Negro profundo con veta clara para piezas de contraste alto.',
    applications: ['Lavabos', 'Islas', 'Muros'],
    gallery: ['/images/material-negro-marquina-hero.png', '/images/project-03-facade.png'],
  },
  {
    slug: 'noir-sahara',
    name: 'Noir Sahara',
    family: 'darks',
    heroImage: '/images/material-noir-sahara-hero.png',
    edgeImage: '/images/material-noir-sahara-edge.png',
    description: 'Oscuro con una textura más orgánica para proyectos contemporáneos.',
    applications: ['Revestimientos', 'Baños', 'Detalles'],
    gallery: ['/images/material-noir-sahara-hero.png', '/images/project-06-outdoor-patio.png'],
  },
  {
    slug: 'virginia-mist',
    name: 'Virginia Mist',
    family: 'darks',
    heroImage: '/images/material-virginia-mist-hero.png',
    edgeImage: '/images/material-virginia-mist-edge.png',
    description: 'Gris mineral con un comportamiento visual muy estable y elegante.',
    applications: ['Pisos', 'Fachadas', 'Escaleras'],
    gallery: ['/images/material-virginia-mist-hero.png', '/images/project-08-staircase.png'],
    specs: { finish: 'Atenuado', thickness: '2 cm', indoor: 'Sí', outdoor: 'Sí' },
  },
  {
    slug: 'wooden-white',
    name: 'Wooden White',
    family: 'wood',
    heroImage: '/images/material-wooden-white-hero.png',
    edgeImage: '/images/material-wooden-white-edge.png',
    description: 'Lectura cálida, clara y con movimiento más suave que un blanco clásico.',
    applications: ['Pisos', 'Recubrimientos', 'Cocinas'],
    gallery: ['/images/material-wooden-white-hero.png', '/images/project-04-living-room-floor.png'],
  },
  {
    slug: 'wooden-grey',
    name: 'Wooden Grey',
    family: 'wood',
    heroImage: '/images/material-wooden-grey-hero.png',
    edgeImage: '/images/material-wooden-grey-edge.png',
    description: 'Un tono intermedio que sostiene proyectos con más textura y menos brillo.',
    applications: ['Pisos', 'Baños', 'Exterior cubierto'],
    gallery: ['/images/material-wooden-grey-hero.png', '/images/project-06-outdoor-patio.png'],
    specs: { finish: 'Mate', thickness: '2 cm', indoor: 'Sí', outdoor: 'Sí' },
  },
  {
    slug: 'wooden-blue',
    name: 'Wooden Blue',
    family: 'wood',
    heroImage: '/images/material-wooden-blue-hero.png',
    edgeImage: '/images/material-wooden-blue-edge.png',
    description: 'La pieza más singular de la familia wood, con una lectura fría pero material.',
    applications: ['Muros', 'Detalles', 'Recepciones'],
    gallery: ['/images/material-wooden-blue-hero.png', '/images/project-01-kitchen-island.png'],
  },
  {
    slug: 'gris-rochelle',
    name: 'Gris Rochelle',
    family: 'exotic',
    heroImage: '/images/material-gris-rochelle-hero.png',
    edgeImage: '/images/material-gris-rochelle-edge.png',
    description: 'Un gris con más carácter visual para proyectos que necesitan un acento más raro.',
    applications: ['Muros', 'Mesas', 'Detalles'],
    gallery: ['/images/material-gris-rochelle-hero.png', '/images/project-07-hotel-lobby.png'],
  },
  {
    slug: 'cinderella',
    name: 'Cinderella',
    family: 'exotic',
    heroImage: '/images/material-cinderella-hero.png',
    edgeImage: '/images/material-cinderella-edge.png',
    description: 'Una pieza más escultórica y expresiva, pensada para focal points.',
    applications: ['Lobbies', 'Islas', 'Muros de acento'],
    gallery: ['/images/material-cinderella-hero.png', '/images/project-03-facade.png'],
    specs: { finish: 'Pulido', indoor: 'Sí' },
  },
];

export const materialBySlug = Object.fromEntries(materials.map((material) => [material.slug, material])) as Record<string, Material>;

export const materialsByFamily = materials.reduce<Record<FamilySlug, Material[]>>(
  (collection, material) => {
    collection[material.family].push(material);
    return collection;
  },
  { whites: [], darks: [], wood: [], exotic: [] },
);
