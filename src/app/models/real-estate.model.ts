// Tipo para operación inmobiliaria
export type OperationType = 'VENTA' | 'ALQUILER' | 'REMATE';

// Interfaz para búsqueda en el hero
export interface HeroSearch {
  operationType: OperationType;
  category?: string;
  department?: string;
}

// Interfaz para propiedad destacada
export interface FeaturedProperty {
  id: string;
  title: string;
  price: number;
  currency: 'USD' | 'UYU';
  mainImage: string;
  tags: string[];
  squareMeters?: number;
  dormitories?: number;
  location?: string;
}

// Estado del remate
export type AuctionStatus = 'HOY' | 'PRÓXIMAMENTE' | 'EN CURSO';

// Interfaz para tarjeta de remate
export interface AuctionCard {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  propertyCount: number;
  mainImage: string;
  status: AuctionStatus;
  department: string;
}

// Interfaz para respuesta de API
export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
