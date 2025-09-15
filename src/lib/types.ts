
export type BusinessCategory = 'restaurant' | 'pharmacy' | 'hairdresser' | 'store';

export type Business = {
  id: string;
  slug: string;
  name: string;
  category: BusinessCategory;
  description: string;
  address: string;
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  hours: {
    [key: string]: string; // e.g., "Monday": "9:00 AM - 5:00 PM"
  };
  coords: {
    lat: number;
    lng: number;
  };
  imageId: string;
  products?: Product[];
  services?: Service[];
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  category?: string;
  stock?: number;
};

export type CartItem = Product & {
    businessName: string;
}

export type Service = {
  id:string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
};

// Types for Dashboard
export type Sale = {
  id: string;
  product: string;
  customer: string;
  date: string;
  amount: number;
  status: 'completado' | 'pendiente' | 'cancelado';
}

export type Appointment = {
    id: string;
    service: string;
    customer: string;
    date: string;
    time: string;
    amount: number;
    status: 'confirmada' | 'pendiente' | 'completada' | 'cancelada';
}
