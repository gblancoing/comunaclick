// This file defines the data structures for the application, acting as a schema for our database model.

// --- Core User and Business Types ---

export type UserRole = 'customer' | 'business_owner';

/**
 * Represents a user in the system. Could be a customer or a business owner.
 * Corresponds to the `users` table.
 */
export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // For storage in the database
  role: UserRole;
  createdAt: string; // ISO 8601 date string
};

export type BusinessCategory = 'restaurant' | 'pharmacy' | 'hairdresser' | 'store';

/**
 * Represents a registered business in the application.
 * Corresponds to the `businesses` table.
 */
export type Business = {
  id: string;
  ownerId: string; // Foreign key to User.id
  name: string;
  slug: string;
  category: BusinessCategory;
  description: string;
  address: string;
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  hours: {
    [key: string]: string; // e.g., "Lunes-Viernes": "9:00 AM - 5:00 PM"
  };
  coords: {
    lat: number;
    lng: number;
  };
  imageId: string;
  createdAt: string; // ISO 8601 date string
};


// --- Product and Service Types ---

/**
 * Represents a product sold by a business.
 * Corresponds to the `products` table.
 */
export type Product = {
  id: string;
  businessId: string; // Foreign key to Business.id
  name: string;
  description: string;
  price: number;
  imageId: string;
  category?: string;
  stock?: number;
};

/**
 * Represents a service offered by a business.
 * Corresponds to the `services` table.
 */
export type Service = {
  id:string;
  businessId: string; // Foreign key to Business.id
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
};


// --- Transactional Types (Orders and Appointments) ---

export type OrderStatus = 'pending' | 'completed' | 'cancelled';

/**
 * Represents a customer's order for products from a single business.
 * Corresponds to the `orders` table.
 */
export type Order = {
  id: string;
  customerId: string; // Foreign key to User.id
  businessId: string; // Foreign key to Business.id
  totalAmount: number;
  status: OrderStatus;
  createdAt: string; // ISO 8601 date string
};

/**
 * Represents a single item within an order.
 * Corresponds to the `order_items` table.
 */
export type OrderItem = {
  id: string;
  orderId: string; // Foreign key to Order.id
  productId: string; // Foreign key to Product.id
  quantity: number;
  price: number; // Price at the time of purchase
};


export type AppointmentStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled';

/**
 * Represents an appointment for a service.
 * Corresponds to the `appointments` table.
 */
export type Appointment = {
    id: string;
    customerId: string; // Foreign key to User.id
    businessId: string; // Foreign key to Business.id
    serviceId: string; // Foreign key to Service.id
    professional: string; // Name of the professional
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
    amount: number;
    status: AppointmentStatus;
    createdAt: string; // ISO 8601 date string
};


// --- Client-Side and Mock Types ---

/**
 * Represents an item in the user's shopping cart on the client-side.
 * It's a denormalized version of a Product for easy display.
 */
export type CartItem = Product & {
    businessName: string;
}

/**
 * MOCK type for dashboard sales display. In a real app, this would be derived from the Orders table.
 */
export type Sale = {
  id: string;
  product: string;
  customer: string;
  date: string;
  amount: number;
  status: 'completado' | 'pendiente' | 'cancelado';
}
