// Backend Service - KisanChain Platform
// Simulates real backend operations with localStorage persistence

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: 'farmer' | 'buyer' | 'admin';
  provider: 'email' | 'google';
  farmDetails?: {
    farmName: string;
    location: string;
    state: string;
    size: string;
    crops: string[];
  };
  walletAddress?: string;
  creditScore: number;
  verified: boolean;
  createdAt: Date;
}

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerAvatar: string;
  farmerRating: number;
  cropName: string;
  cropEmoji: string;
  cropType: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  aiSuggestedPrice?: number;
  harvestDate: string;
  location: string;
  state: string;
  description: string;
  image: string;
  certifications: string[];
  nftTokenId?: string;
  transactionHash?: string;
  status: 'draft' | 'pending' | 'active' | 'sold' | 'expired';
  soldPercentage: number;
  isNFT: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerPhone?: string;
  buyerAddress?: string;
  sellerId: string;
  sellerName: string;
  cropId: string;
  cropName: string;
  cropEmoji: string;
  cropImage: string;
  quantity: number;
  pricePerUnit: number;
  totalAmount: number;
  advanceAmount: number;
  remainingAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'advance_paid' | 'fully_paid' | 'refunded';
  paymentMethod: 'wallet' | 'upi' | 'bank';
  transactionHash?: string;
  shippingAddress: string;
  deliveryDate?: string;
  trackingId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WalletConnection {
  address: string;
  balance: number;
  network: string;
  isConnected: boolean;
  transactions: WalletTransaction[];
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit' | 'nft_mint' | 'nft_transfer';
  amount: number;
  description: string;
  hash: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: Date;
}

export interface AIRecommendation {
  suggestedPrice: number;
  priceRange: { min: number; max: number };
  marketTrend: 'up' | 'down' | 'stable';
  confidence: number;
  insights: string[];
  demandLevel: 'high' | 'medium' | 'low';
}

// Simulated delay to mimic real API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate realistic delays
const getRandomDelay = (min = 200, max = 800) => Math.floor(Math.random() * (max - min) + min);

// Local Storage Keys
const STORAGE_KEYS = {
  USERS: 'kc_users',
  CURRENT_USER: 'kc_current_user',
  CROPS: 'kc_crops',
  ORDERS: 'kc_orders',
  WALLET: 'kc_wallet',
  NOTIFICATIONS: 'kc_notifications',
  AI_CACHE: 'kc_ai_cache',
};

// Generate unique IDs
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Generate transaction hash
const generateTxHash = () => `0x${Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;

// Generate order number
const generateOrderNumber = () => `KC${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

// Initialize with realistic mock data
const initializeMockData = () => {
  // Initialize default users
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const defaultUsers: User[] = [
      {
        id: 'user_demo_farmer',
        email: 'ramesh@kisanchain.com',
        name: 'Ramesh Kumar',
        phone: '+91 98765 43210',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
        role: 'farmer',
        provider: 'email',
        farmDetails: {
          farmName: 'Kumar Organic Farms',
          location: 'Amritsar',
          state: 'Punjab',
          size: '15 acres',
          crops: ['wheat', 'rice', 'vegetables'],
        },
        creditScore: 785,
        verified: true,
        createdAt: new Date('2023-06-15'),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  // Initialize default crops from farmers
  if (!localStorage.getItem(STORAGE_KEYS.CROPS)) {
    const defaultCrops: CropListing[] = [
      {
        id: 'crop_default_1',
        farmerId: 'user_demo_farmer',
        farmerName: 'Ramesh Kumar',
        farmerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
        farmerRating: 4.8,
        cropName: 'Premium Basmati Rice',
        cropEmoji: '🍚',
        cropType: 'rice',
        category: 'grains',
        quantity: 500,
        unit: 'kg',
        pricePerUnit: 85,
        aiSuggestedPrice: 82,
        harvestDate: '2024-03-15',
        location: 'Amritsar',
        state: 'Punjab',
        description: 'Premium quality basmati rice grown using traditional farming methods. Long grain, aromatic, perfect for biryani.',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        certifications: ['Organic', 'Farm Fresh', 'Verified'],
        nftTokenId: 'NFT_QIE_RICE001',
        transactionHash: generateTxHash(),
        status: 'active',
        soldPercentage: 35,
        isNFT: true,
        views: 234,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date(),
      },
      {
        id: 'crop_default_2',
        farmerId: 'user_demo_farmer',
        farmerName: 'Ramesh Kumar',
        farmerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
        farmerRating: 4.8,
        cropName: 'Organic Wheat',
        cropEmoji: '🌾',
        cropType: 'wheat',
        category: 'grains',
        quantity: 1000,
        unit: 'kg',
        pricePerUnit: 32,
        aiSuggestedPrice: 35,
        harvestDate: '2024-04-01',
        location: 'Amritsar',
        state: 'Punjab',
        description: 'High-quality organic wheat with excellent protein content. Perfect for chapati and bread.',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
        certifications: ['Organic', 'Pesticide Free'],
        nftTokenId: 'NFT_QIE_WHEAT001',
        transactionHash: generateTxHash(),
        status: 'active',
        soldPercentage: 20,
        isNFT: true,
        views: 156,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(defaultCrops));
  }

  // Initialize orders
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    const defaultOrders: Order[] = [
      {
        id: 'order_sample_1',
        orderNumber: 'KCMN7X8K2A',
        buyerId: 'buyer_1',
        buyerName: 'Metro Fresh Mart',
        buyerPhone: '+91 98123 45678',
        buyerAddress: 'Plot 45, Industrial Area, New Delhi',
        sellerId: 'user_demo_farmer',
        sellerName: 'Ramesh Kumar',
        cropId: 'crop_default_1',
        cropName: 'Premium Basmati Rice',
        cropEmoji: '🍚',
        cropImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        quantity: 100,
        pricePerUnit: 85,
        totalAmount: 8500,
        advanceAmount: 4250,
        remainingAmount: 4250,
        status: 'confirmed',
        paymentStatus: 'advance_paid',
        paymentMethod: 'wallet',
        transactionHash: generateTxHash(),
        shippingAddress: 'Metro Fresh Mart, Plot 45, Industrial Area, Phase 2, New Delhi - 110020',
        deliveryDate: '2024-03-20',
        trackingId: 'SHIP' + Date.now().toString(36).toUpperCase(),
        createdAt: new Date('2024-02-15'),
        updatedAt: new Date(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(defaultOrders));
  }
};

initializeMockData();

// ============ AUTH SERVICE ============
export const AuthService = {
  async signUp(email: string, password: string, name: string, role: 'farmer' | 'buyer' = 'farmer'): Promise<{ user: User | null; error: string | null }> {
    await delay(getRandomDelay(600, 1200));
    
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      console.log('🔴 [Auth] Registration failed: Email already exists');
      return { user: null, error: 'An account with this email already exists' };
    }

    // Validate email
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return { user: null, error: 'Please enter a valid email address' };
    }

    // Validate password
    if (password.length < 6) {
      return { user: null, error: 'Password must be at least 6 characters' };
    }
    
    const newUser: User = {
      id: generateId('user'),
      email,
      name,
      role,
      provider: 'email',
      creditScore: 650,
      verified: false,
      createdAt: new Date(),
    };
    
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
    
    console.log('✅ [Auth] User registered successfully:', newUser.email);
    return { user: newUser, error: null };
  },

  async signIn(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
    await delay(getRandomDelay(400, 800));
    
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      console.log('🔴 [Auth] Login failed: User not found');
      return { user: null, error: 'Invalid email or password' };
    }
    
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    console.log('✅ [Auth] User logged in:', user.email);
    return { user, error: null };
  },

  async signInWithGoogle(): Promise<{ user: User | null; error: string | null }> {
    await delay(getRandomDelay(800, 1500));
    
    // Simulate Google OAuth - in production this would use real OAuth
    const googleNames = ['Arjun Sharma', 'Priya Patel', 'Vikram Singh', 'Anita Desai', 'Kiran Rao'];
    const randomName = googleNames[Math.floor(Math.random() * googleNames.length)];
    const emailPrefix = randomName.toLowerCase().replace(' ', '.');
    
    const googleUser: User = {
      id: generateId('google'),
      email: `${emailPrefix}@gmail.com`,
      name: randomName,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomName.replace(' ', '')}`,
      role: 'farmer',
      provider: 'google',
      creditScore: 700,
      verified: true,
      createdAt: new Date(),
    };
    
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    
    // Check if Google user already exists
    const existingUser = users.find(u => u.provider === 'google' && u.email === googleUser.email);
    if (existingUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(existingUser));
      console.log('✅ [Auth] Google user logged in:', existingUser.email);
      return { user: existingUser, error: null };
    }
    
    users.push(googleUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(googleUser));
    
    console.log('✅ [Auth] Google OAuth successful:', googleUser.email);
    return { user: googleUser, error: null };
  },

  async signOut(): Promise<void> {
    await delay(200);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    console.log('✅ [Auth] User signed out');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
  },

  async updateProfile(updates: Partial<User>): Promise<User | null> {
    await delay(getRandomDelay(300, 600));
    
    const currentUser = this.getCurrentUser();
    if (!currentUser) return null;

    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const index = users.findIndex(u => u.id === currentUser.id);
    
    if (index === -1) return null;

    const updatedUser = { ...users[index], ...updates };
    users[index] = updatedUser;
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    
    console.log('✅ [Auth] Profile updated');
    return updatedUser;
  },
};

// ============ CROP DATABASE SERVICE ============
export const CropService = {
  async getAllCrops(filters?: { category?: string; state?: string; status?: string }): Promise<CropListing[]> {
    await delay(getRandomDelay(200, 500));
    
    let crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    
    if (filters) {
      if (filters.category) {
        crops = crops.filter(c => c.category === filters.category);
      }
      if (filters.state) {
        crops = crops.filter(c => c.state === filters.state);
      }
      if (filters.status) {
        crops = crops.filter(c => c.status === filters.status);
      }
    }
    
    console.log(`📦 [Database] Retrieved ${crops.length} crops`);
    return crops;
  },

  async getCropById(id: string): Promise<CropListing | null> {
    await delay(getRandomDelay(100, 300));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    const crop = crops.find(c => c.id === id);
    
    // Increment view count
    if (crop) {
      crop.views = (crop.views || 0) + 1;
      localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(crops));
    }
    
    return crop || null;
  },

  async getCropsByFarmer(farmerId: string): Promise<CropListing[]> {
    await delay(getRandomDelay(200, 400));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    return crops.filter(c => c.farmerId === farmerId);
  },

  async createCrop(cropData: Omit<CropListing, 'id' | 'createdAt' | 'updatedAt' | 'nftTokenId' | 'transactionHash' | 'views'>): Promise<CropListing> {
    await delay(getRandomDelay(1000, 2000));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    
    const newCrop: CropListing = {
      ...cropData,
      id: generateId('crop'),
      nftTokenId: `NFT_QIE_${Date.now().toString(36).toUpperCase()}`,
      transactionHash: generateTxHash(),
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    crops.push(newCrop);
    localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(crops));
    
    console.log('✅ [Database] Crop created:', newCrop.id);
    console.log('🎨 [Blockchain] NFT minted:', newCrop.nftTokenId);
    console.log('📝 [Blockchain] Transaction:', newCrop.transactionHash);
    
    return newCrop;
  },

  async updateCrop(id: string, updates: Partial<CropListing>): Promise<CropListing | null> {
    await delay(getRandomDelay(300, 600));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    const index = crops.findIndex(c => c.id === id);
    
    if (index === -1) return null;
    
    crops[index] = { ...crops[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(crops));
    
    console.log('✅ [Database] Crop updated:', id);
    return crops[index];
  },

  async deleteCrop(id: string): Promise<boolean> {
    await delay(getRandomDelay(300, 500));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    const filtered = crops.filter(c => c.id !== id);
    
    if (filtered.length === crops.length) return false;
    
    localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(filtered));
    console.log('✅ [Database] Crop deleted:', id);
    return true;
  },

  async searchCrops(query: string): Promise<CropListing[]> {
    await delay(getRandomDelay(200, 400));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    const lowerQuery = query.toLowerCase();
    
    return crops.filter(c => 
      c.cropName.toLowerCase().includes(lowerQuery) ||
      c.farmerName.toLowerCase().includes(lowerQuery) ||
      c.location.toLowerCase().includes(lowerQuery) ||
      c.state.toLowerCase().includes(lowerQuery) ||
      c.description.toLowerCase().includes(lowerQuery)
    );
  },
};

// ============ ORDER SERVICE ============
export const OrderService = {
  async createOrder(orderData: {
    buyerId: string;
    buyerName: string;
    sellerId: string;
    sellerName: string;
    cropId: string;
    cropName: string;
    cropEmoji: string;
    cropImage: string;
    quantity: number;
    pricePerUnit: number;
    shippingAddress: string;
    paymentMethod?: 'wallet' | 'upi' | 'bank';
  }): Promise<Order> {
    await delay(getRandomDelay(1000, 2000));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const totalAmount = orderData.quantity * orderData.pricePerUnit;
    const advanceAmount = Math.round(totalAmount * 0.5); // 50% advance
    
    const newOrder: Order = {
      ...orderData,
      id: generateId('order'),
      orderNumber: generateOrderNumber(),
      totalAmount,
      advanceAmount,
      remainingAmount: totalAmount - advanceAmount,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: orderData.paymentMethod || 'wallet',
      transactionHash: generateTxHash(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    orders.push(newOrder);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    
    console.log('✅ [Database] Order created:', newOrder.orderNumber);
    console.log('📝 [Blockchain] Order recorded on chain');
    
    return newOrder;
  },

  async getOrdersByUser(userId: string, role: 'buyer' | 'seller' = 'seller'): Promise<Order[]> {
    await delay(getRandomDelay(200, 400));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    
    if (role === 'buyer') {
      return orders.filter(o => o.buyerId === userId);
    }
    return orders.filter(o => o.sellerId === userId);
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    await delay(getRandomDelay(100, 200));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    return orders.find(o => o.id === orderId) || null;
  },

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<Order | null> {
    await delay(getRandomDelay(400, 800));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index === -1) return null;
    
    orders[index].status = status;
    orders[index].updatedAt = new Date();
    
    // Auto-update payment status based on order status
    if (status === 'delivered') {
      orders[index].paymentStatus = 'fully_paid';
    }
    
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    
    console.log('✅ [Database] Order status updated:', orderId, '->', status);
    return orders[index];
  },

  async processPayment(orderId: string, paymentType: 'advance' | 'full'): Promise<{ success: boolean; transactionHash: string; order: Order | null }> {
    await delay(getRandomDelay(1500, 3000));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index === -1) {
      return { success: false, transactionHash: '', order: null };
    }
    
    const txHash = generateTxHash();
    
    if (paymentType === 'advance') {
      orders[index].paymentStatus = 'advance_paid';
      orders[index].status = 'confirmed';
    } else {
      orders[index].paymentStatus = 'fully_paid';
      orders[index].remainingAmount = 0;
    }
    
    orders[index].transactionHash = txHash;
    orders[index].updatedAt = new Date();
    
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    
    console.log('✅ [Payment] Transaction successful:', txHash);
    console.log('📝 [Blockchain] Payment recorded on QIE chain');
    
    return { success: true, transactionHash: txHash, order: orders[index] };
  },

  async cancelOrder(orderId: string, reason?: string): Promise<boolean> {
    await delay(getRandomDelay(500, 1000));
    
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index === -1) return false;
    
    orders[index].status = 'cancelled';
    orders[index].notes = reason;
    orders[index].updatedAt = new Date();
    
    if (orders[index].paymentStatus !== 'pending') {
      orders[index].paymentStatus = 'refunded';
      console.log('💰 [Payment] Refund initiated for order:', orderId);
    }
    
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    console.log('✅ [Database] Order cancelled:', orderId);
    
    return true;
  },
};

// ============ WALLET SERVICE ============
export const WalletService = {
  async connectWallet(): Promise<WalletConnection> {
    await delay(getRandomDelay(1000, 2000));
    
    // Generate realistic wallet address
    const wallet: WalletConnection = {
      address: `0x${Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      balance: Math.floor(Math.random() * 50000) / 100 + 10, // 10-510 QIE tokens
      network: 'QIE Mainnet',
      isConnected: true,
      transactions: [],
    };
    
    localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(wallet));
    
    console.log('✅ [Wallet] Connected:', wallet.address);
    console.log('💰 [Wallet] Balance:', wallet.balance, 'QIE');
    
    return wallet;
  },

  async disconnectWallet(): Promise<void> {
    await delay(200);
    localStorage.removeItem(STORAGE_KEYS.WALLET);
    console.log('✅ [Wallet] Disconnected');
  },

  getWallet(): WalletConnection | null {
    const walletStr = localStorage.getItem(STORAGE_KEYS.WALLET);
    return walletStr ? JSON.parse(walletStr) : null;
  },

  async getBalance(): Promise<number> {
    await delay(getRandomDelay(100, 300));
    const wallet = this.getWallet();
    return wallet?.balance || 0;
  },

  async mintNFT(cropData: { name: string; farmerId: string }): Promise<{ tokenId: string; transactionHash: string }> {
    await delay(getRandomDelay(2000, 4000));
    
    const tokenId = `NFT_QIE_${Date.now().toString(36).toUpperCase()}`;
    const txHash = generateTxHash();
    
    // Record transaction
    const wallet = this.getWallet();
    if (wallet) {
      wallet.transactions.push({
        id: generateId('tx'),
        type: 'nft_mint',
        amount: 0.001, // Gas fee
        description: `Minted NFT: ${cropData.name}`,
        hash: txHash,
        status: 'confirmed',
        timestamp: new Date(),
      });
      localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(wallet));
    }
    
    console.log('✅ [Blockchain] NFT minted:', tokenId);
    console.log('📝 [Blockchain] Transaction hash:', txHash);
    
    return { tokenId, transactionHash: txHash };
  },

  async transferNFT(tokenId: string, toAddress: string): Promise<{ success: boolean; transactionHash: string }> {
    await delay(getRandomDelay(1500, 3000));
    
    const txHash = generateTxHash();
    
    const wallet = this.getWallet();
    if (wallet) {
      wallet.transactions.push({
        id: generateId('tx'),
        type: 'nft_transfer',
        amount: 0.0005,
        description: `Transferred NFT: ${tokenId}`,
        hash: txHash,
        status: 'confirmed',
        timestamp: new Date(),
      });
      localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(wallet));
    }
    
    console.log('✅ [Blockchain] NFT transferred:', tokenId, '->', toAddress);
    
    return { success: true, transactionHash: txHash };
  },

  async sendPayment(toAddress: string, amount: number, description: string): Promise<{ success: boolean; transactionHash: string }> {
    await delay(getRandomDelay(1500, 3000));
    
    const wallet = this.getWallet();
    if (!wallet || wallet.balance < amount) {
      return { success: false, transactionHash: '' };
    }
    
    const txHash = generateTxHash();
    
    wallet.balance -= amount;
    wallet.transactions.push({
      id: generateId('tx'),
      type: 'debit',
      amount,
      description,
      hash: txHash,
      status: 'confirmed',
      timestamp: new Date(),
    });
    
    localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(wallet));
    
    console.log('✅ [Payment] Sent', amount, 'QIE to', toAddress);
    console.log('📝 [Blockchain] Transaction:', txHash);
    
    return { success: true, transactionHash: txHash };
  },
};

// ============ AI SERVICE (Real Gemini Integration) ============
import { GeminiAI } from './config';

export const AIService = {
  async getPriceRecommendation(cropData: { 
    cropType: string; 
    quantity: number; 
    location: string; 
    state: string;
    certifications?: string[];
  }): Promise<AIRecommendation> {
    console.log('🤖 [AI] Requesting price recommendation from Gemini...');
    
    try {
      const result = await GeminiAI.generatePriceRecommendation(
        cropData.cropType,
        cropData.quantity,
        `${cropData.location}, ${cropData.state}`
      );
      
      // Apply certification bonuses
      let certBonus = 1.0;
      if (cropData.certifications?.includes('Organic')) certBonus += 0.15;
      if (cropData.certifications?.includes('GI Tagged')) certBonus += 0.20;
      if (cropData.certifications?.includes('Pesticide Free')) certBonus += 0.10;
      
      const adjustedPrice = Math.round(result.suggestedPrice * certBonus);
      
      const insights = [
        result.reasoning,
        result.trend === 'up' ? 'Prices are trending upward this season' : 
          result.trend === 'down' ? 'Consider holding for better prices' : 'Market is stable',
        cropData.certifications?.includes('Organic') ? 'Organic premium applied (+15%)' : 'Consider organic certification for higher prices',
      ];

      console.log('🤖 [AI] Gemini recommendation received for', cropData.cropType);

      return {
        suggestedPrice: adjustedPrice,
        priceRange: {
          min: Math.round(result.marketLow * certBonus),
          max: Math.round(result.marketHigh * certBonus),
        },
        marketTrend: result.trend,
        confidence: Math.round(result.confidence * 100),
        insights,
        demandLevel: result.trend === 'up' ? 'high' : result.trend === 'down' ? 'low' : 'medium',
      };
    } catch (error) {
      console.error('🤖 [AI] Gemini error, using fallback:', error);
      // Fallback logic
      const basePrices: Record<string, number> = {
        rice: 45, wheat: 28, tomatoes: 35, potatoes: 20, onions: 30,
        mangoes: 80, cotton: 65, sugarcane: 3.5, pulses: 110, vegetables: 40,
      };
      
      const basePrice = basePrices[cropData.cropType.toLowerCase()] || 50;
      return {
        suggestedPrice: basePrice,
        priceRange: { min: Math.round(basePrice * 0.9), max: Math.round(basePrice * 1.1) },
        marketTrend: 'stable',
        confidence: 75,
        insights: ['Market analysis based on historical data'],
        demandLevel: 'medium',
      };
    }
  },

  async getMarketInsights(location: string): Promise<{ insights: Array<{ type: string; title: string; description: string; priority: string }> }> {
    console.log('🤖 [AI] Requesting market insights from Gemini...');
    
    try {
      const result = await GeminiAI.getMarketInsights(['wheat', 'rice', 'vegetables', 'pulses']);
      
      const insights = result.insights.map(insight => ({
        type: insight.urgency === 'high' ? 'price' : insight.urgency === 'medium' ? 'demand' : 'action',
        title: `${insight.crop.charAt(0).toUpperCase() + insight.crop.slice(1)} Update`,
        description: insight.recommendation,
        priority: insight.urgency,
      }));
      
      console.log('🤖 [AI] Gemini market insights received');
      return { insights };
    } catch (error) {
      console.error('🤖 [AI] Gemini error, using fallback:', error);
      return {
        insights: [
          { type: 'price', title: 'Wheat Prices Rising', description: 'Wheat prices expected to increase by 12% in the next 2 weeks.', priority: 'high' },
          { type: 'weather', title: 'Favorable Weather', description: 'Good conditions for kharif crops ahead.', priority: 'medium' },
          { type: 'demand', title: 'Organic Premium', description: 'Organic produce fetching 20-30% premium.', priority: 'high' },
        ],
      };
    }
  },
};

// ============ ANALYTICS SERVICE ============
export const AnalyticsService = {
  async getDashboardStats(userId: string): Promise<{
    totalEarnings: number;
    activeCrops: number;
    pendingOrders: number;
    completedOrders: number;
    creditScore: number;
    monthlyEarnings: Array<{ month: string; amount: number }>;
    cropDistribution: Array<{ name: string; value: number; color: string }>;
  }> {
    await delay(getRandomDelay(300, 600));
    
    const crops: CropListing[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    const orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const user = AuthService.getCurrentUser();
    
    const userCrops = crops.filter(c => c.farmerId === userId);
    const userOrders = orders.filter(o => o.sellerId === userId);
    
    const totalEarnings = userOrders
      .filter(o => o.paymentStatus === 'fully_paid' || o.paymentStatus === 'advance_paid')
      .reduce((sum, o) => sum + (o.paymentStatus === 'fully_paid' ? o.totalAmount : o.advanceAmount), 0);

    return {
      totalEarnings,
      activeCrops: userCrops.filter(c => c.status === 'active').length,
      pendingOrders: userOrders.filter(o => o.status === 'pending' || o.status === 'confirmed').length,
      completedOrders: userOrders.filter(o => o.status === 'completed' || o.status === 'delivered').length,
      creditScore: user?.creditScore || 650,
      monthlyEarnings: [
        { month: 'Jan', amount: 45000 },
        { month: 'Feb', amount: 52000 },
        { month: 'Mar', amount: 48000 },
        { month: 'Apr', amount: 61000 },
        { month: 'May', amount: 55000 },
        { month: 'Jun', amount: 67000 },
      ],
      cropDistribution: [
        { name: 'Wheat', value: 35, color: '#FF6B35' },
        { name: 'Rice', value: 25, color: '#4CAF50' },
        { name: 'Vegetables', value: 20, color: '#2196F3' },
        { name: 'Fruits', value: 12, color: '#9C27B0' },
        { name: 'Others', value: 8, color: '#FF9800' },
      ],
    };
  },
};
