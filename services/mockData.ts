import { Product, Order, UserRole } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Paracétamol Pro 1000mg',
    description: 'Analgésique et antipyrétique pour le soulagement de la douleur et de la fièvre.',
    category: 'Médicaments',
    price: 3.50,
    stock: 1200,
    minStockThreshold: 100,
    manufacturer: 'Sanofi',
    expiryDate: '2025-12-31',
    lotNumber: 'PARA-2023-001',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    dosage: '1000mg',
    requiresPrescription: false
  },
  {
    id: '2',
    name: 'Amoxicilline Générique',
    description: 'Antibiotique de la famille des bêta-lactamines pour infections bactériennes.',
    category: 'Médicaments',
    price: 8.20,
    stock: 45,
    minStockThreshold: 50,
    manufacturer: 'Biogaran',
    expiryDate: '2024-11-15',
    lotNumber: 'AMOX-2023-045',
    imageUrl: 'https://picsum.photos/400/400?random=2',
    dosage: '500mg',
    requiresPrescription: true
  },
  {
    id: '3',
    name: 'Kit de Premiers Secours',
    description: 'Kit complet pour soins d\'urgence mineurs. Conforme normes UE.',
    category: 'Matériel Médical',
    price: 25.00,
    stock: 300,
    minStockThreshold: 20,
    manufacturer: 'MediSafe',
    expiryDate: '2027-01-01',
    lotNumber: 'KIT-2024-002',
    imageUrl: 'https://picsum.photos/400/400?random=3',
    dosage: 'N/A',
    requiresPrescription: false
  },
  {
    id: '4',
    name: 'Sérum Physiologique',
    description: 'Solution nasale et ophtalmique stérile en unidose.',
    category: 'Parapharmacie',
    price: 4.50,
    stock: 2000,
    minStockThreshold: 200,
    manufacturer: 'PhysioLab',
    expiryDate: '2026-06-30',
    lotNumber: 'SER-2024-112',
    imageUrl: 'https://picsum.photos/400/400?random=4',
    dosage: '5ml x 30',
    requiresPrescription: false
  },
  {
    id: '5',
    name: 'Insuline Glargine',
    description: 'Insuline à action prolongée pour le traitement du diabète.',
    category: 'Médicaments',
    price: 45.00,
    stock: 15,
    minStockThreshold: 20,
    manufacturer: 'Sanofi',
    expiryDate: '2024-08-01', // Low shelf life demo
    lotNumber: 'INS-2023-888',
    imageUrl: 'https://picsum.photos/400/400?random=5',
    dosage: '100 UI/ml',
    requiresPrescription: true
  },
  {
    id: '6',
    name: 'Masques Chirurgicaux Type IIR',
    description: 'Boîte de 50 masques haute filtration résistants aux éclaboussures.',
    category: 'Consommables',
    price: 5.90,
    stock: 5000,
    minStockThreshold: 1000,
    manufacturer: 'ProtectMed',
    expiryDate: '2028-01-01',
    lotNumber: 'MSK-2024-999',
    imageUrl: 'https://picsum.photos/400/400?random=6',
    dosage: 'N/A',
    requiresPrescription: false
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 50 },
      { ...MOCK_PRODUCTS[3], quantity: 20 }
    ],
    total: 265.00,
    status: 'delivered',
    date: '2024-05-10'
  },
  {
    id: 'ORD-002',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[1], quantity: 10 }
    ],
    total: 82.00,
    status: 'pending',
    date: '2024-05-22'
  }
];

export const SALES_DATA = [
  { name: 'Jan', value: 4000 },
  { name: 'Fév', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Avr', value: 2780 },
  { name: 'Mai', value: 1890 },
  { name: 'Juin', value: 2390 },
  { name: 'Juil', value: 3490 },
];