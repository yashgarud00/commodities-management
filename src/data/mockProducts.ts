export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Mock database
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wheat',
    category: 'Grain',
    price: 25.5,
    quantity: 1000,
    description: 'High-quality wheat suitable for flour production',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Rice',
    category: 'Grain',
    price: 18.75,
    quantity: 1500,
    description: 'Premium basmati rice',
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Corn',
    category: 'Grain',
    price: 15.0,
    quantity: 800,
    description: 'Yellow corn for animal feed and processing',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    name: 'Soybean',
    category: 'Legumes',
    price: 35.25,
    quantity: 500,
    description: 'Non-GMO soybeans for oil and meal production',
    createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    name: 'Barley',
    category: 'Grain',
    price: 22.0,
    quantity: 600,
    description: 'Malting barley for brewery and food industry',
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
