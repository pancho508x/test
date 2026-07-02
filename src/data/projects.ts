import { images } from '@/lib/images';

export type Project = {
  slug: string;
  title: string;
  image: string;
  description: string;
};

export const projects: Project[] = [
  { slug: 'kitchen-island', title: 'Kitchen Island', image: images.projects[0], description: 'High-contrast centerpiece installation.' },
  { slug: 'bathroom-vanity', title: 'Bathroom Vanity', image: images.projects[1], description: 'Soft lines and clean finish.' },
  { slug: 'facade', title: 'Facade', image: images.projects[2], description: 'Exterior application with strong visual rhythm.' },
  { slug: 'living-room-floor', title: 'Living Room Floor', image: images.projects[3], description: 'Large-format surface across a broad plane.' },
  { slug: 'touch-detail', title: 'Touch Detail', image: images.projects[4], description: 'Material texture shown in natural light.' },
  { slug: 'outdoor-patio', title: 'Outdoor Patio', image: images.projects[5], description: 'Outdoor-grade installation with calm tone.' },
];
