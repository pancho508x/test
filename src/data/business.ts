import type { Business } from '@/data/types';

export const business = {
  name: 'Natural Stone',
  whatsappNumber: '5210000000000',
  phone: '+52 000 000 0000',
  address: 'Pendiente de confirmación',
  hours: 'Lunes a sábado, 9:00 - 18:00',
  stats: [
    { value: '20+', label: 'Años activos' },
    { value: '1,200+', label: 'Proyectos' },
    { value: '180k+', label: 'm² entregados' },
  ],
} satisfies Business;
