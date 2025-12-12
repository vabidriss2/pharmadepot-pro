export enum UserRole {
  GUEST = 'GUEST',
  PHARMACIST = 'PHARMACIST',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  licenseNumber?: string;
  companyName?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  minStockThreshold: number;
  manufacturer: string;
  expiryDate: string;
  lotNumber: string;
  imageUrl: string;
  dosage: string;
  requiresPrescription: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
}

export interface StatData {
  name: string;
  value: number;
}