// Mock data for KisanChain platform

export interface Crop {
  id: string;
  name: string;
  emoji: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerKg: number;
  aiSuggestedPrice?: number;
  harvestDate: string;
  location: string;
  state: string;
  farmer: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
  };
  image: string;
  certifications: string[];
  description: string;
  status: 'active' | 'pending' | 'sold' | 'harvesting';
  soldPercentage: number;
  isNFT: boolean;
}

export interface Order {
  id: string;
  cropId: string;
  cropName: string;
  cropEmoji: string;
  quantity: number;
  totalAmount: number;
  advancePaid: number;
  remainingAmount: number;
  buyer: {
    name: string;
    location: string;
  };
  status: 'pending' | 'confirmed' | 'in-transit' | 'delivered' | 'completed';
  deliveryDate: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  txHash: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface AIInsight {
  id: string;
  type: 'price' | 'weather' | 'demand' | 'action';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  icon: string;
  actionText?: string;
}

export const cropCategories = [
  { id: 'grains', name: 'Grains & Cereals', emoji: '🌾' },
  { id: 'vegetables', name: 'Vegetables', emoji: '🥬' },
  { id: 'fruits', name: 'Fruits', emoji: '🍎' },
  { id: 'pulses', name: 'Pulses & Legumes', emoji: '🫘' },
  { id: 'spices', name: 'Spices', emoji: '🌶️' },
  { id: 'cash', name: 'Cash Crops', emoji: '🏭' },
];

export const indianStates = [
  'Punjab', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra',
  'Karnataka', 'Gujarat', 'Rajasthan', 'Tamil Nadu', 'Andhra Pradesh',
  'West Bengal', 'Bihar', 'Odisha', 'Telangana', 'Kerala'
];

export const mockCrops: Crop[] = [
  {
    id: '1',
    name: 'Premium Basmati Rice',
    emoji: '🍚',
    category: 'grains',
    quantity: 500,
    unit: 'kg',
    pricePerKg: 85,
    aiSuggestedPrice: 82,
    harvestDate: '2024-03-15',
    location: 'Amritsar',
    state: 'Punjab',
    farmer: {
      id: 'f1',
      name: 'Ramesh Kumar',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
      rating: 4.8,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    certifications: ['Organic', 'Farm Fresh'],
    description: 'Premium quality basmati rice grown using traditional farming methods.',
    status: 'active',
    soldPercentage: 35,
    isNFT: true,
  },
  {
    id: '2',
    name: 'Organic Wheat',
    emoji: '🌾',
    category: 'grains',
    quantity: 1000,
    unit: 'kg',
    pricePerKg: 32,
    aiSuggestedPrice: 35,
    harvestDate: '2024-04-01',
    location: 'Indore',
    state: 'Madhya Pradesh',
    farmer: {
      id: 'f2',
      name: 'Suresh Singh',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh',
      rating: 4.5,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
    certifications: ['Organic', 'Pesticide Free'],
    description: 'High-quality organic wheat with excellent protein content.',
    status: 'active',
    soldPercentage: 20,
    isNFT: true,
  },
  {
    id: '3',
    name: 'Fresh Tomatoes',
    emoji: '🍅',
    category: 'vegetables',
    quantity: 200,
    unit: 'kg',
    pricePerKg: 45,
    aiSuggestedPrice: 48,
    harvestDate: '2024-02-28',
    location: 'Nashik',
    state: 'Maharashtra',
    farmer: {
      id: 'f3',
      name: 'Anjali Devi',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali',
      rating: 4.9,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1546470427-227c7369676d?w=400',
    certifications: ['Farm Fresh'],
    description: 'Fresh, juicy tomatoes perfect for cooking and salads.',
    status: 'active',
    soldPercentage: 60,
    isNFT: true,
  },
  {
    id: '4',
    name: 'Green Chillies',
    emoji: '🌶️',
    category: 'spices',
    quantity: 50,
    unit: 'kg',
    pricePerKg: 65,
    aiSuggestedPrice: 62,
    harvestDate: '2024-02-20',
    location: 'Guntur',
    state: 'Andhra Pradesh',
    farmer: {
      id: 'f4',
      name: 'Vikram Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
      rating: 4.7,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=400',
    certifications: ['Farm Fresh', 'Pesticide Free'],
    description: 'Premium quality green chillies with the perfect heat level.',
    status: 'active',
    soldPercentage: 45,
    isNFT: true,
  },
  {
    id: '5',
    name: 'Fresh Potatoes',
    emoji: '🥔',
    category: 'vegetables',
    quantity: 800,
    unit: 'kg',
    pricePerKg: 22,
    aiSuggestedPrice: 24,
    harvestDate: '2024-03-10',
    location: 'Agra',
    state: 'Uttar Pradesh',
    farmer: {
      id: 'f5',
      name: 'Priya Sharma',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      rating: 4.6,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber7a?w=400',
    certifications: ['Farm Fresh'],
    description: 'Fresh potatoes perfect for all your cooking needs.',
    status: 'active',
    soldPercentage: 25,
    isNFT: true,
  },
  {
    id: '6',
    name: 'Yellow Onions',
    emoji: '🧅',
    category: 'vegetables',
    quantity: 600,
    unit: 'kg',
    pricePerKg: 35,
    aiSuggestedPrice: 38,
    harvestDate: '2024-03-05',
    location: 'Lasalgaon',
    state: 'Maharashtra',
    farmer: {
      id: 'f6',
      name: 'Mahesh Patil',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mahesh',
      rating: 4.4,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
    certifications: ['Farm Fresh'],
    description: 'High-quality yellow onions with excellent storage life.',
    status: 'active',
    soldPercentage: 40,
    isNFT: true,
  },
  {
    id: '7',
    name: 'Cotton (Kapas)',
    emoji: '☁️',
    category: 'cash',
    quantity: 2000,
    unit: 'kg',
    pricePerKg: 72,
    aiSuggestedPrice: 75,
    harvestDate: '2024-04-15',
    location: 'Rajkot',
    state: 'Gujarat',
    farmer: {
      id: 'f7',
      name: 'Jayesh Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jayesh',
      rating: 4.8,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=400',
    certifications: ['Organic'],
    description: 'Premium quality cotton with long staple fiber.',
    status: 'pending',
    soldPercentage: 0,
    isNFT: true,
  },
  {
    id: '8',
    name: 'Alphonso Mangoes',
    emoji: '🥭',
    category: 'fruits',
    quantity: 300,
    unit: 'kg',
    pricePerKg: 180,
    aiSuggestedPrice: 175,
    harvestDate: '2024-05-01',
    location: 'Ratnagiri',
    state: 'Maharashtra',
    farmer: {
      id: 'f8',
      name: 'Ganesh Deshmukh',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ganesh',
      rating: 4.9,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400',
    certifications: ['Organic', 'GI Tagged'],
    description: 'Premium Alphonso mangoes from Ratnagiri.',
    status: 'pending',
    soldPercentage: 15,
    isNFT: true,
  },
  {
    id: '9',
    name: 'Kashmiri Saffron',
    emoji: '🌸',
    category: 'spices',
    quantity: 5,
    unit: 'kg',
    pricePerKg: 285000,
    aiSuggestedPrice: 290000,
    harvestDate: '2024-11-15',
    location: 'Pampore',
    state: 'Kashmir',
    farmer: {
      id: 'f9',
      name: 'Abdul Rashid',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Abdul',
      rating: 5.0,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=400',
    certifications: ['GI Tagged', 'Organic', 'Premium'],
    description: 'Authentic Kashmiri Saffron - the world\'s finest.',
    status: 'active',
    soldPercentage: 80,
    isNFT: true,
  },
  {
    id: '10',
    name: 'Green Cardamom',
    emoji: '🌿',
    category: 'spices',
    quantity: 100,
    unit: 'kg',
    pricePerKg: 2500,
    aiSuggestedPrice: 2600,
    harvestDate: '2024-03-20',
    location: 'Idukki',
    state: 'Kerala',
    farmer: {
      id: 'f10',
      name: 'Thomas Mathew',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas',
      rating: 4.7,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400',
    certifications: ['Organic', 'Premium'],
    description: 'Premium green cardamom from the hills of Kerala.',
    status: 'active',
    soldPercentage: 55,
    isNFT: true,
  },
  {
    id: '11',
    name: 'Fresh Sugarcane',
    emoji: '🎋',
    category: 'cash',
    quantity: 5000,
    unit: 'kg',
    pricePerKg: 4,
    aiSuggestedPrice: 4.5,
    harvestDate: '2024-02-15',
    location: 'Muzaffarnagar',
    state: 'Uttar Pradesh',
    farmer: {
      id: 'f11',
      name: 'Rajveer Yadav',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajveer',
      rating: 4.3,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1527847263472-aa5338d178b8?w=400',
    certifications: ['Farm Fresh'],
    description: 'Fresh sugarcane with high sucrose content.',
    status: 'active',
    soldPercentage: 30,
    isNFT: true,
  },
  {
    id: '12',
    name: 'Red Bananas',
    emoji: '🍌',
    category: 'fruits',
    quantity: 400,
    unit: 'kg',
    pricePerKg: 55,
    aiSuggestedPrice: 58,
    harvestDate: '2024-03-01',
    location: 'Kanniyakumari',
    state: 'Tamil Nadu',
    farmer: {
      id: 'f12',
      name: 'Murugan K',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Murugan',
      rating: 4.6,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    certifications: ['Organic', 'Farm Fresh'],
    description: 'Exotic red bananas rich in nutrients.',
    status: 'active',
    soldPercentage: 50,
    isNFT: true,
  },
  {
    id: '13',
    name: 'Moong Dal',
    emoji: '🫘',
    category: 'pulses',
    quantity: 300,
    unit: 'kg',
    pricePerKg: 120,
    aiSuggestedPrice: 125,
    harvestDate: '2024-04-10',
    location: 'Bikaner',
    state: 'Rajasthan',
    farmer: {
      id: 'f13',
      name: 'Bhagwan Singh',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bhagwan',
      rating: 4.5,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1585996068109-62d1c1e8e18d?w=400',
    certifications: ['Organic', 'Pesticide Free'],
    description: 'Premium quality moong dal for daily cooking.',
    status: 'active',
    soldPercentage: 35,
    isNFT: true,
  },
  {
    id: '14',
    name: 'Turmeric (Haldi)',
    emoji: '🟡',
    category: 'spices',
    quantity: 200,
    unit: 'kg',
    pricePerKg: 150,
    aiSuggestedPrice: 155,
    harvestDate: '2024-03-25',
    location: 'Erode',
    state: 'Tamil Nadu',
    farmer: {
      id: 'f14',
      name: 'Selvam R',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Selvam',
      rating: 4.8,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400',
    certifications: ['Organic', 'GI Tagged'],
    description: 'High curcumin content turmeric from Erode.',
    status: 'active',
    soldPercentage: 70,
    isNFT: true,
  },
  {
    id: '15',
    name: 'Tender Coconuts',
    emoji: '🥥',
    category: 'fruits',
    quantity: 1000,
    unit: 'pieces',
    pricePerKg: 25,
    aiSuggestedPrice: 28,
    harvestDate: '2024-02-20',
    location: 'Coimbatore',
    state: 'Tamil Nadu',
    farmer: {
      id: 'f15',
      name: 'Kannan P',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kannan',
      rating: 4.4,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=400',
    certifications: ['Farm Fresh'],
    description: 'Fresh tender coconuts and mature coconuts.',
    status: 'active',
    soldPercentage: 45,
    isNFT: true,
  },
  {
    id: '16',
    name: 'Malabar Black Pepper',
    emoji: '⚫',
    category: 'spices',
    quantity: 80,
    unit: 'kg',
    pricePerKg: 550,
    aiSuggestedPrice: 575,
    harvestDate: '2024-04-05',
    location: 'Wayanad',
    state: 'Kerala',
    farmer: {
      id: 'f16',
      name: 'Joseph Kurien',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joseph',
      rating: 4.9,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1599909631715-cd8ea2d7df54?w=400',
    certifications: ['Organic', 'Premium'],
    description: 'King of spices - premium Malabar black pepper.',
    status: 'active',
    soldPercentage: 65,
    isNFT: true,
  },
  {
    id: '17',
    name: 'Darjeeling Tea',
    emoji: '🍵',
    category: 'cash',
    quantity: 150,
    unit: 'kg',
    pricePerKg: 1200,
    aiSuggestedPrice: 1250,
    harvestDate: '2024-04-20',
    location: 'Darjeeling',
    state: 'West Bengal',
    farmer: {
      id: 'f17',
      name: 'Tenzing Sherpa',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tenzing',
      rating: 4.9,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
    certifications: ['GI Tagged', 'Organic', 'Premium'],
    description: 'First flush Darjeeling tea - the champagne of teas.',
    status: 'active',
    soldPercentage: 85,
    isNFT: true,
  },
  {
    id: '18',
    name: 'Nagpur Oranges',
    emoji: '🍊',
    category: 'fruits',
    quantity: 500,
    unit: 'kg',
    pricePerKg: 60,
    aiSuggestedPrice: 65,
    harvestDate: '2024-01-15',
    location: 'Nagpur',
    state: 'Maharashtra',
    farmer: {
      id: 'f18',
      name: 'Santosh Thakur',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Santosh',
      rating: 4.6,
      verified: true,
    },
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400',
    certifications: ['GI Tagged', 'Farm Fresh'],
    description: 'Famous Nagpur oranges - sweet and juicy.',
    status: 'active',
    soldPercentage: 75,
    isNFT: true,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    cropId: '1',
    cropName: 'Premium Basmati Rice',
    cropEmoji: '🍚',
    quantity: 100,
    totalAmount: 8500,
    advancePaid: 5100,
    remainingAmount: 3400,
    buyer: { name: 'Delhi Fresh Mart', location: 'New Delhi' },
    status: 'in-transit',
    deliveryDate: '2024-03-20',
    createdAt: '2024-03-10',
  },
  {
    id: 'ORD-002',
    cropId: '3',
    cropName: 'Fresh Tomatoes',
    cropEmoji: '🍅',
    quantity: 50,
    totalAmount: 2250,
    advancePaid: 1350,
    remainingAmount: 900,
    buyer: { name: 'Mumbai Vegetables Co.', location: 'Mumbai' },
    status: 'confirmed',
    deliveryDate: '2024-03-05',
    createdAt: '2024-02-28',
  },
  {
    id: 'ORD-003',
    cropId: '9',
    cropName: 'Kashmiri Saffron',
    cropEmoji: '🌸',
    quantity: 1,
    totalAmount: 285000,
    advancePaid: 171000,
    remainingAmount: 114000,
    buyer: { name: 'Royal Spices Ltd.', location: 'Bangalore' },
    status: 'pending',
    deliveryDate: '2024-11-20',
    createdAt: '2024-03-01',
  },
];

export const mockTransactions: Transaction[] = [
  { id: 'tx1', type: 'credit', amount: 171000, description: 'Advance payment - Saffron', date: '2024-03-01', txHash: '0x1234...5678', status: 'completed' },
  { id: 'tx2', type: 'credit', amount: 5100, description: 'Advance payment - Basmati Rice', date: '2024-03-10', txHash: '0xabcd...efgh', status: 'completed' },
  { id: 'tx3', type: 'credit', amount: 1350, description: 'Advance payment - Tomatoes', date: '2024-02-28', txHash: '0x9876...5432', status: 'completed' },
  { id: 'tx4', type: 'debit', amount: 500, description: 'Platform fee', date: '2024-02-25', txHash: '0xijkl...mnop', status: 'completed' },
  { id: 'tx5', type: 'credit', amount: 12000, description: 'Full payment - Wheat Order', date: '2024-02-20', txHash: '0xqrst...uvwx', status: 'completed' },
];

export const mockAIInsights: AIInsight[] = [
  { id: '1', type: 'price', priority: 'high', title: 'Tomato Prices Rising', description: 'Market analysis shows tomato prices will increase by 15-20% in the next 2 weeks.', icon: '📈', actionText: 'List Now' },
  { id: '2', type: 'weather', priority: 'medium', title: 'Rain Expected Next Week', description: 'Weather forecast indicates moderate rainfall in your region.', icon: '🌧️', actionText: 'View Forecast' },
  { id: '3', type: 'demand', priority: 'high', title: 'High Demand for Organic Rice', description: 'Consumer demand for organic basmati rice has increased by 40%.', icon: '🔥', actionText: 'Update Listing' },
  { id: '4', type: 'action', priority: 'low', title: 'Complete Your Profile', description: 'Adding farm photos can increase buyer trust by 20%.', icon: '✅', actionText: 'Complete Now' },
  { id: '5', type: 'price', priority: 'medium', title: 'Saffron Season Peak', description: 'Saffron prices at 5-year high. Consider early harvesting.', icon: '💰', actionText: 'View Analysis' },
];

export const farmerDashboardStats = {
  totalEarnings: 256750,
  activeCrops: 8,
  pendingOrders: 5,
  creditScore: 812,
  monthlyEarnings: [
    { month: 'Sep', amount: 22000 },
    { month: 'Oct', amount: 38500 },
    { month: 'Nov', amount: 42000 },
    { month: 'Dec', amount: 58000 },
    { month: 'Jan', amount: 75000 },
    { month: 'Feb', amount: 91250 },
  ],
  cropDistribution: [
    { name: 'Rice', value: 35, color: '#FF6B35' },
    { name: 'Wheat', value: 20, color: '#4CAF50' },
    { name: 'Spices', value: 25, color: '#F7931E' },
    { name: 'Vegetables', value: 12, color: '#42A5F5' },
    { name: 'Fruits', value: 8, color: '#AB47BC' },
  ],
};

export const currentFarmer = {
  id: 'f1',
  name: 'Ramesh Kumar',
  phone: '+91 98765 43210',
  email: 'ramesh@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
  location: 'Amritsar, Punjab',
  rating: 4.8,
  totalSales: 256750,
  memberSince: '2023-06-15',
  verified: true,
  walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595d9c2d',
};
