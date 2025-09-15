import type { Business } from './types';

export const businesses: Business[] = [
  {
    id: '1',
    slug: 'buen-sabor',
    name: 'Restaurante Buen Sabor',
    category: 'restaurant',
    description: 'Auténtica comida casera con los mejores ingredientes de la región. Un lugar para disfrutar en familia.',
    address: 'Av. Principal 123, Vitacura, Santiago',
    contact: {
      phone: '+56987654321',
      email: 'contacto@buensabor.cl',
      website: 'www.buensabor.cl',
    },
    hours: {
      'Lunes-Viernes': '12:00 - 22:00',
      'Sábado': '12:00 - 23:00',
      'Domingo': 'Cerrado',
    },
    coords: { lat: -33.4005, lng: -70.5753 },
    imageId: 'restaurant-1',
    products: [
      { id: 'p3', name: 'Ceviche Mixto', description: 'Pescado y mariscos frescos marinados en jugo de limón.', price: 14000, imageId: 'product-3', category: 'Entradas', stock: 15 },
      { id: 'p1', name: 'Lomo Saltado', description: 'Trozos de carne de res salteados con cebolla, tomate y papas fritas.', price: 12500, imageId: 'product-1', category: 'Platos de Fondo', stock: 25 },
      { id: 'p2', name: 'Pastel de Choclo', description: 'Clásico pastel chileno con pino de carne y cubierta de maíz.', price: 10900, imageId: 'product-2', category: 'Platos de Fondo', stock: 20 },
    ],
  },
  {
    id: '2',
    slug: 'farmacia-salud',
    name: 'Farmacia Salud Total',
    category: 'pharmacy',
    description: 'Tu farmacia de confianza. Ofrecemos medicamentos, productos de cuidado personal y más.',
    address: 'Calle Falsa 456, Las Condes, Santiago',
    contact: {
      phone: '+56912345678',
      email: 'info@farmaciasalud.cl',
      website: 'www.farmaciasalud.cl',
    },
    hours: {
      'Lunes-Sábado': '09:00 - 21:00',
      'Domingo': '10:00 - 18:00',
    },
    coords: { lat: -33.4163, lng: -70.5983 },
    imageId: 'pharmacy-1',
    products: [
      { id: 'p4', name: 'Paracetamol 500mg', description: 'Caja con 20 comprimidos para el alivio del dolor y la fiebre.', price: 2500, imageId: 'product-4', category: 'Medicamentos sin receta', stock: 150 },
      { id: 'p5', name: 'Vitamina C Efervescente', description: 'Tubo con 10 tabletas efervescentes sabor naranja.', price: 4500, imageId: 'product-5', category: 'Vitaminas y Suplementos', stock: 80 },
    ],
  },
  {
    id: '3',
    slug: 'estilo-urbano',
    name: 'Peluquería Estilo Urbano',
    category: 'hairdresser',
    description: 'Cortes de pelo modernos y clásicos para hombres y mujeres. Especialistas en coloración y peinados.',
    address: 'Paseo Ahumada 789, Santiago Centro',
    contact: {
      phone: '+56955554444',
      email: 'citas@estilourbano.cl',
      website: 'www.estilourbano.cl',
    },
    hours: {
      'Lunes-Viernes': '10:00 - 20:00',
      'Sábado': '10:00 - 16:00',
      'Domingo': 'Cerrado',
    },
    coords: { lat: -33.4419, lng: -70.6503 },
    imageId: 'hairdresser-1',
    services: [
      { id: 's1', name: 'Corte de Dama', description: 'Incluye lavado, corte y secado.', price: 25000, duration: 60 },
      { id: 's2', name: 'Corte de Varón', description: 'Corte con máquina y/o tijera.', price: 15000, duration: 30 },
      { id: 's3', name: 'Coloración Completa', description: 'Aplicación de tinte en todo el cabello.', price: 45000, duration: 120 },
    ],
  },
  {
    id: '4',
    slug: 'ferreteria-el-maestro',
    name: 'Ferretería El Maestro',
    category: 'store',
    description: 'Todo para tus proyectos de construcción y reparación. Herramientas, materiales y asesoría experta.',
    address: 'Av. Independencia 1010, Independencia, Santiago',
    contact: {
      phone: '+56933332222',
      email: 'ventas@elmaestro.cl',
      website: 'www.elmaestro.cl',
    },
    hours: {
      'Lunes-Viernes': '08:30 - 18:30',
      'Sábado': '09:00 - 14:00',
      'Domingo': 'Cerrado',
    },
    coords: { lat: -33.4245, lng: -70.6521 },
    imageId: 'store-1',
    products: [
      { id: 'p6', name: 'Martillo Carpintero', description: 'Mango de madera, cabeza de acero forjado.', price: 8990, imageId: 'product-6', category: 'Herramientas Manuales', stock: 40 },
      { id: 'p7', name: 'Set de Destornilladores', description: 'Juego de 6 piezas, punta magnética.', price: 15990, imageId: 'product-7', category: 'Herramientas Manuales', stock: 33 },
    ],
  },
];

export const getBusinessBySlug = (slug: string): Business | undefined => {
  return businesses.find((b) => b.slug === slug);
};

export const getBusinessesByCategory = (category: string): Business[] => {
    return businesses.filter(b => b.category === category);
}

export const searchBusinesses = (query: string, category?: string): Business[] => {
    let results = businesses;

    if (category) {
        results = results.filter(b => b.category === category);
    }

    if (query) {
        const lowerCaseQuery = query.toLowerCase();
        results = results.filter(b => 
            b.name.toLowerCase().includes(lowerCaseQuery) ||
            b.description.toLowerCase().includes(lowerCaseQuery) ||
            (b.products && b.products.some(p => p.name.toLowerCase().includes(lowerCaseQuery))) ||
            (b.services && b.services.some(s => s.name.toLowerCase().includes(lowerCaseQuery)))
        );
    }
    
    return results;
}
