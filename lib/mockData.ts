// Mock data para la demo
export interface Tendero {
  id: string;
  codigo: string;
  nombre: string;
  email: string;
  telefono: string;
  puntos: number;
  metaMensual: number;
  comprasActuales: number;
}

export interface Compra {
  id: string;
  fecha: string;
  monto: number;
  skus: string[];
  imagen: string;
  estado: 'pendiente' | 'verificado' | 'rechazado';
  puntos: number;
}

export interface Premio {
  id: string;
  nombre: string;
  puntos: number;
  tipo: 'instantaneo' | 'acumulado';
  usado: boolean;
  fechaGanado: string;
}

// Tendero de demo
export const tenderoDemo: Tendero = {
  id: '1',
  codigo: 'TND-2024-001',
  nombre: 'Juan Pérez García',
  email: 'juan@minimarket.com',
  telefono: '+57 300 123 4567',
  puntos: 2850,
  metaMensual: 5000000,
  comprasActuales: 3250000,
};

// Compras de demo
export const comprasDemo: Compra[] = [
  {
    id: 'C1',
    fecha: '2025-02-01',
    monto: 850000,
    skus: ['ACI-001', 'ACI-002', 'ACI-003'],
    imagen: '📦',
    estado: 'verificado',
    puntos: 850,
  },
  {
    id: 'C2',
    fecha: '2025-01-30',
    monto: 650000,
    skus: ['ACI-002', 'ACI-004'],
    imagen: '📦',
    estado: 'verificado',
    puntos: 650,
  },
  {
    id: 'C3',
    fecha: '2025-01-28',
    monto: 920000,
    skus: ['ACI-001', 'ACI-003', 'ACI-005'],
    imagen: '📦',
    estado: 'verificado',
    puntos: 920,
  },
  {
    id: 'C4',
    fecha: '2025-01-25',
    monto: 450000,
    skus: ['ACI-002'],
    imagen: '📦',
    estado: 'pendiente',
    puntos: 0,
  },
];

// Premios disponibles
export const premiosDisponibles = [
  { id: 'P1', nombre: 'Ventilador Agua Cielo', puntos: 500, tipo: 'instantaneo' },
  { id: 'P2', nombre: 'Enfriador 12L', puntos: 800, tipo: 'instantaneo' },
  { id: 'P3', nombre: 'Smart TV 32"', puntos: 2000, tipo: 'acumulado' },
  { id: 'P4', nombre: 'Refrigerador Industrial', puntos: 3500, tipo: 'acumulado' },
];

// Premios ganados
export const premiosGanados: Premio[] = [
  {
    id: 'G1',
    nombre: 'Ventilador Agua Cielo',
    puntos: 500,
    tipo: 'instantaneo',
    usado: true,
    fechaGanado: '2025-01-15',
  },
  {
    id: 'G2',
    nombre: 'Enfriador 12L',
    puntos: 800,
    tipo: 'instantaneo',
    usado: false,
    fechaGanado: '2025-01-28',
  },
];

// SKUs de promoción
export const skusPromocion = [
  'ACI-001: Agua Cielo 600ml (Pack 6)',
  'ACI-002: Agua Cielo 1L (Pack 12)',
  'ACI-003: Agua Cielo 1.5L (Pack 8)',
  'ACI-004: Agua Cielo Frutas 600ml',
  'ACI-005: Agua Cielo Gas 500ml',
];
