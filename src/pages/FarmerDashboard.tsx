import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Leaf, 
  PlusCircle, 
  Package, 
  Wallet,
  HandCoins,
  Brain,
  Settings,
  Mic,
  TrendingUp,
  Star,
  Bell,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  MapPin,
  Loader2,
  Terminal
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { CartSidebar } from '@/components/CartSidebar';
import { StatCard } from '@/components/StatCard';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { useTranslation } from '@/hooks/useTranslation';
import { useAppStore, formatCurrency, truncateAddress } from '@/lib/store';
import { 
  currentFarmer, 
  farmerDashboardStats, 
  mockCrops, 
  mockOrders, 
  mockTransactions, 
  mockAIInsights,
  cropCategories 
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

type DashboardSection = 'dashboard' | 'crops' | 'list-crop' | 'orders' | 'earnings' | 'loans' | 'ai-insights' | 'settings';

const FarmerDashboard = () => {
  const { t } = useTranslation();
  const { wallet, user } = useAppStore();
  const [activeSection, setActiveSection] = useState<DashboardSection>('dashboard');
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  const sidebarItems = [
    { id: 'dashboard' as const, icon: LayoutDashboard, label: t.dashboard.title, badge: null },
    { id: 'crops' as const, icon: Leaf, label: t.dashboard.myCrops, badge: null },
    { id: 'list-crop' as const, icon: PlusCircle, label: t.dashboard.listCrop, badge: null },
    { id: 'orders' as const, icon: Package, label: t.dashboard.orders, badge: 3 },
    { id: 'earnings' as const, icon: Wallet, label: t.dashboard.earnings, badge: null },
    { id: 'loans' as const, icon: HandCoins, label: t.dashboard.loans, badge: null },
    { id: 'ai-insights' as const, icon: Brain, label: t.dashboard.aiInsights, badge: 2 },
    { id: 'settings' as const, icon: Settings, label: t.dashboard.settings, badge: null },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartSidebar />

      <div className="flex pt-16 md:pt-20">
        {/* Sidebar */}
        <aside className="fixed left-0 top-16 md:top-20 bottom-0 w-64 lg:w-72 bg-sidebar border-r border-sidebar-border hidden md:flex flex-col z-40">
          {/* Farmer Profile */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={user?.avatar || currentFarmer.avatar}
                  alt={user?.name || currentFarmer.name}
                  className="w-14 h-14 rounded-2xl border-2 border-primary"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-sidebar" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{user?.name || user?.email?.split('@')[0] || currentFarmer.name}</h3>
                <p className="text-sm text-muted-foreground truncate">
                  {wallet.isConnected ? truncateAddress(wallet.address!) : 'Wallet not connected'}
                </p>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-4 h-4',
                      i < Math.floor(currentFarmer.rating)
                        ? 'text-warning fill-warning'
                        : 'text-muted-foreground'
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{currentFarmer.rating}</span>
              {currentFarmer.verified && (
                <span className="ml-auto text-xs text-info flex items-center gap-1">
                  ✓ Verified
                </span>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  'sidebar-item w-full',
                  activeSection === item.id && 'sidebar-item-active'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="w-5 h-5 rounded-full gradient-primary text-xs flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Voice Command */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={() => {
                setIsVoiceActive(!isVoiceActive);
                toast.info(isVoiceActive ? 'Voice command stopped' : 'Listening for voice commands...');
              }}
              className={cn(
                'w-full flex items-center justify-center gap-3 py-4 rounded-2xl transition-all',
                isVoiceActive
                  ? 'gradient-primary animate-pulse'
                  : 'bg-card border border-border hover:border-primary'
              )}
            >
              <Mic className={cn('w-5 h-5', isVoiceActive && 'animate-pulse')} />
              <span className="font-medium">{t.dashboard.voiceCommand}</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 md:ml-64 lg:ml-72 p-4 md:p-8">
          {/* Mobile Navigation */}
          <div className="md:hidden overflow-x-auto pb-4 mb-4 -mx-4 px-4 scrollbar-hide">
            <div className="flex gap-2 min-w-max">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
                    activeSection === item.id
                      ? 'gradient-primary text-primary-foreground'
                      : 'bg-card border border-border hover:border-primary'
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          {activeSection === 'dashboard' && <DashboardOverview />}
          {activeSection === 'crops' && <MyCrops onAddNew={() => setActiveSection('list-crop')} />}
          {activeSection === 'list-crop' && <ListNewCrop />}
          {activeSection === 'orders' && <Orders />}
          {activeSection === 'earnings' && <Earnings />}
          {activeSection === 'loans' && <MicroLoans />}
          {activeSection === 'ai-insights' && <AIInsights />}
          {activeSection === 'settings' && <SettingsSection />}
        </main>
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  const { t } = useTranslation();
  const { user } = useAppStore();
  const displayName = user?.name || user?.email?.split('@')[0] || 'Farmer';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.dashboard.welcome}, {displayName}! 👋</h1>
          <p className="text-muted-foreground">Here's what's happening with your farm today</p>
        </div>
        <Button className="gradient-primary border-0 gap-2">
          <Bell className="w-4 h-4" />
          3 New Notifications
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          icon={<Wallet className="w-6 h-6" />}
          label={t.dashboard.totalEarnings}
          value={formatCurrency(farmerDashboardStats.totalEarnings)}
          trend={{ value: '+12%', isPositive: true }}
        />
        <StatCard
          icon={<Leaf className="w-6 h-6" />}
          label={t.dashboard.activeCrops}
          value={farmerDashboardStats.activeCrops}
          delay={0.1}
        />
        <StatCard
          icon={<Package className="w-6 h-6" />}
          label={t.dashboard.pendingOrders}
          value={farmerDashboardStats.pendingOrders}
          delay={0.2}
        />
        <StatCard
          icon={<Star className="w-6 h-6" />}
          label={t.dashboard.creditScore}
          value={farmerDashboardStats.creditScore}
          trend={{ value: '+5', isPositive: true }}
          delay={0.3}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Earnings Chart */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-6">Earnings Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={farmerDashboardStats.monthlyEarnings}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crop Distribution */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-6">Crop Distribution</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={farmerDashboardStats.cropDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {farmerDashboardStats.cropDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {farmerDashboardStats.cropDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-4">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-2xl">
            🤖
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-semibold text-lg mb-1">AI Recommendation</h3>
            <p className="text-muted-foreground">
              Based on current market trends, consider listing your wheat now. Prices are expected to rise by 15% next week.
            </p>
          </div>
          <Button className="gradient-primary border-0">
            List Wheat Now
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold">Recent Activity</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="space-y-4">
          {mockTransactions.slice(0, 4).map((tx) => (
            <div
              key={tx.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-card/50 hover:bg-card transition-colors"
            >
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                tx.type === 'credit' ? 'bg-success/20' : 'bg-destructive/20'
              )}>
                {tx.type === 'credit' ? (
                  <ArrowDownRight className="w-5 h-5 text-success" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 text-destructive" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{tx.description}</p>
                <p className="text-sm text-muted-foreground">{tx.date}</p>
              </div>
              <p className={cn(
                'font-semibold',
                tx.type === 'credit' ? 'text-success' : 'text-destructive'
              )}>
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const MyCrops = ({ onAddNew }: { onAddNew: () => void }) => {
  const [filter, setFilter] = useState('all');
  const farmerCrops = mockCrops.filter(c => c.farmer.id === 'f1' || true); // Show all for demo

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold">My Crops</h1>
        <Button onClick={onAddNew} className="gradient-primary border-0 gap-2">
          <PlusCircle className="w-4 h-4" />
          List New Crop
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['all', 'active', 'pending', 'sold'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors whitespace-nowrap',
              filter === status
                ? 'gradient-primary text-primary-foreground'
                : 'bg-card border border-border hover:border-primary'
            )}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Crops Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {farmerCrops.map((crop, index) => (
          <motion.div
            key={crop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card overflow-hidden group"
          >
            <div className="relative aspect-video">
              <img
                src={crop.image}
                alt={crop.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                {crop.isNFT && <span className="badge-nft">🎨 NFT</span>}
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  crop.status === 'active' ? 'bg-success/90' : 'bg-warning/90'
                )}>
                  {crop.status}
                </span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <span>{crop.emoji}</span>
                {crop.name}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4" />
                  {crop.quantity} {crop.unit}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {crop.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {crop.harvestDate}
                </div>
                <div className="font-semibold gradient-text">
                  {formatCurrency(crop.pricePerKg)}/kg
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Sold</span>
                  <span className="font-medium">{crop.soldPercentage}%</span>
                </div>
                <Progress value={crop.soldPercentage} className="h-2" />
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">View Details</Button>
                <Button size="sm" className="flex-1 gradient-primary border-0">Edit</Button>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add New Card */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onAddNew}
          className="glass-card min-h-[300px] flex flex-col items-center justify-center gap-4 border-2 border-dashed border-border hover:border-primary transition-colors group"
        >
          <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
            <PlusCircle className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <p className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
            List New Crop
          </p>
        </motion.button>
      </div>
    </motion.div>
  );
};

const ListNewCrop = () => {
  const [step, setStep] = useState(1);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiPrice, setAIPrice] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    cropType: '',
    cropName: '',
    quantity: '',
    harvestDate: '',
    location: '',
    description: '',
    pricePerKg: '',
    advancePercentage: 50,
    certifications: [] as string[],
  });

  const getAIPrice = () => {
    setIsAILoading(true);
    setTimeout(() => {
      setAIPrice(Math.floor(Math.random() * 50) + 30);
      setIsAILoading(false);
      toast.success('AI price recommendation generated!');
    }, 2000);
  };

  const handleSubmit = () => {
    toast.success('Crop listed successfully! NFT minting in progress...');
    setTimeout(() => {
      toast.success('🎨 NFT Minted! Your crop is now live on the marketplace.');
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">List New Crop</h1>
        <p className="text-muted-foreground">Create a Pre-Harvest NFT and start selling</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {['Basic Info', 'Pricing', 'Verification'].map((label, index) => (
          <div key={label} className="flex items-center">
            <div className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors',
              step > index + 1
                ? 'gradient-primary'
                : step === index + 1
                ? 'gradient-primary'
                : 'bg-card border border-border'
            )}>
              {step > index + 1 ? '✓' : index + 1}
            </div>
            {index < 2 && (
              <div className={cn(
                'w-12 md:w-24 h-1 mx-2 rounded-full transition-colors',
                step > index + 1 ? 'gradient-primary' : 'bg-border'
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Crop Type</label>
              <select
                value={formData.cropType}
                onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                className="w-full p-3 rounded-xl input-glass bg-card border border-border"
              >
                <option value="">Select type</option>
                {cropCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.emoji} {cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Crop Name</label>
              <Input
                value={formData.cropName}
                onChange={(e) => setFormData({ ...formData, cropName: e.target.value })}
                placeholder="e.g., Basmati Rice"
                className="input-glass"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Quantity (kg)</label>
              <Input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="500"
                className="input-glass"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Expected Harvest Date</label>
              <Input
                type="date"
                value={formData.harvestDate}
                onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
                className="input-glass"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-2">Location</label>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Village, District, State"
                className="input-glass"
              />
            </div>
          </div>

          {/* Certifications */}
          <div>
            <label className="block text-sm font-medium mb-3">Certifications</label>
            <div className="flex flex-wrap gap-4">
              {['Organic', 'Pesticide Free', 'Farm Fresh'].map((cert) => (
                <label key={cert} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={formData.certifications.includes(cert)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({ ...formData, certifications: [...formData.certifications, cert] });
                      } else {
                        setFormData({ ...formData, certifications: formData.certifications.filter(c => c !== cert) });
                      }
                    }}
                  />
                  <span className="text-sm">{cert}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Product Images</label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-card mx-auto mb-4 flex items-center justify-center">
                📷
              </div>
              <p className="text-muted-foreground">Drag and drop or click to upload</p>
              <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your crop quality, farming methods, etc."
              className="input-glass min-h-[100px]"
            />
          </div>

          <Button onClick={() => setStep(2)} className="w-full gradient-primary border-0 h-12">
            Continue to Pricing
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      )}

      {/* Step 2: Pricing */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-6"
        >
          {/* AI Recommendation */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-info/10 to-info/5 border border-info/20">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-info/20 flex items-center justify-center text-2xl">
                🤖
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-semibold">AI Price Recommendation</h3>
                <p className="text-sm text-muted-foreground">Let Gemini AI analyze market data and suggest optimal pricing</p>
              </div>
              <Button
                onClick={getAIPrice}
                disabled={isAILoading}
                variant="outline"
                className="border-info text-info hover:bg-info/10"
              >
                {isAILoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Get AI Recommendation'
                )}
              </Button>
            </div>
            {aiPrice && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-xl bg-card/50 grid grid-cols-3 gap-4 text-center"
              >
                <div>
                  <p className="text-sm text-muted-foreground">Recommended</p>
                  <p className="text-2xl font-bold text-info">₹{aiPrice}/kg</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market Low</p>
                  <p className="text-xl font-semibold text-destructive">₹{aiPrice - 8}/kg</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market High</p>
                  <p className="text-xl font-semibold text-success">₹{aiPrice + 12}/kg</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Manual Price */}
          <div>
            <label className="block text-sm font-medium mb-2">Price per kg (₹)</label>
            <Input
              type="number"
              value={formData.pricePerKg}
              onChange={(e) => setFormData({ ...formData, pricePerKg: e.target.value })}
              placeholder={aiPrice ? String(aiPrice) : '50'}
              className="input-glass text-2xl h-16"
            />
          </div>

          {/* Advance Payment */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Advance Payment Required</label>
              <span className="text-sm font-semibold gradient-text">{formData.advancePercentage}%</span>
            </div>
            <Slider
              value={[formData.advancePercentage]}
              onValueChange={(val) => setFormData({ ...formData, advancePercentage: val[0] })}
              min={40}
              max={60}
              step={5}
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>40% min</span>
              <span>60% max</span>
            </div>
          </div>

          {/* Payment Breakdown */}
          {formData.pricePerKg && formData.quantity && (
            <div className="p-4 rounded-xl bg-card/50 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Value</span>
                <span className="font-semibold">{formatCurrency(Number(formData.pricePerKg) * Number(formData.quantity))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Advance ({formData.advancePercentage}%)</span>
                <span className="font-semibold text-success">
                  {formatCurrency((Number(formData.pricePerKg) * Number(formData.quantity) * formData.advancePercentage) / 100)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">On Delivery</span>
                <span className="font-semibold">
                  {formatCurrency((Number(formData.pricePerKg) * Number(formData.quantity) * (100 - formData.advancePercentage)) / 100)}
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
              Back
            </Button>
            <Button onClick={() => setStep(3)} className="flex-1 gradient-primary border-0">
              Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* Step 3: Verification */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-6"
        >
          <h3 className="font-semibold text-lg">Review Your Listing</h3>

          {/* NFT Preview */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge-nft">🎨 Pre-Harvest NFT</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Crop:</span> {formData.cropName || 'Not specified'}</div>
              <div><span className="text-muted-foreground">Quantity:</span> {formData.quantity || 0} kg</div>
              <div><span className="text-muted-foreground">Location:</span> {formData.location || 'Not specified'}</div>
              <div><span className="text-muted-foreground">Harvest:</span> {formData.harvestDate || 'Not specified'}</div>
              <div><span className="text-muted-foreground">Price:</span> ₹{formData.pricePerKg || 0}/kg</div>
              <div><span className="text-muted-foreground">Advance:</span> {formData.advancePercentage}%</div>
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-3 cursor-pointer">
            <Checkbox className="mt-1" />
            <span className="text-sm text-muted-foreground">
              I confirm that the information provided is accurate and I agree to the{' '}
              <a href="#" className="text-primary hover:underline">Terms of Service</a> and{' '}
              <a href="#" className="text-primary hover:underline">Smart Contract Agreement</a>
            </span>
          </label>

          <div className="flex gap-4">
            <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
              Back
            </Button>
            <Button onClick={handleSubmit} className="flex-1 gradient-primary border-0 pulse-glow">
              🎨 Mint NFT & List Crop
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

const Orders = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">Orders</h1>

      <div className="space-y-4">
        {mockOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="text-3xl">{order.cropEmoji}</div>
                <div>
                  <h3 className="font-semibold">{order.cropName}</h3>
                  <p className="text-sm text-muted-foreground">Order #{order.id}</p>
                </div>
              </div>
              <span className={cn(
                'px-4 py-1 rounded-full text-sm font-medium capitalize',
                order.status === 'in-transit' && 'bg-warning/20 text-warning',
                order.status === 'confirmed' && 'bg-info/20 text-info',
                order.status === 'delivered' && 'bg-success/20 text-success'
              )}>
                {order.status}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Quantity</p>
                <p className="font-medium">{order.quantity} kg</p>
              </div>
              <div>
                <p className="text-muted-foreground">Buyer</p>
                <p className="font-medium">{order.buyer.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Advance Paid</p>
                <p className="font-medium text-success">{formatCurrency(order.advancePaid)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Remaining</p>
                <p className="font-medium">{formatCurrency(order.remainingAmount)}</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Delivery Progress</span>
                <span>{order.status === 'in-transit' ? '60%' : order.status === 'delivered' ? '100%' : '30%'}</span>
              </div>
              <Progress value={order.status === 'in-transit' ? 60 : order.status === 'delivered' ? 100 : 30} />
            </div>

            <div className="flex gap-3 mt-4">
              <Button variant="outline" size="sm">Track Order</Button>
              <Button size="sm" className="gradient-primary border-0">Update Status</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Earnings = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">Earnings</h1>

      {/* Wallet Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">Total Balance</p>
          <p className="text-3xl font-bold gradient-text">{formatCurrency(farmerDashboardStats.totalEarnings)}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">Pending Payments</p>
          <p className="text-3xl font-bold text-warning">{formatCurrency(4300)}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">This Month</p>
          <p className="text-3xl font-bold text-success">{formatCurrency(41250)}</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-6">Transaction History</h3>
        <div className="space-y-3">
          {mockTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-card/50 hover:bg-card transition-colors"
            >
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                tx.type === 'credit' ? 'bg-success/20' : 'bg-destructive/20'
              )}>
                {tx.type === 'credit' ? (
                  <ArrowDownRight className="w-5 h-5 text-success" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 text-destructive" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{tx.description}</p>
                <p className="text-sm text-muted-foreground">{tx.date} • {tx.txHash}</p>
              </div>
              <p className={cn(
                'font-semibold',
                tx.type === 'credit' ? 'text-success' : 'text-destructive'
              )}>
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const MicroLoans = () => {
  const [loanAmount, setLoanAmount] = useState([25000]);
  const [repaymentPeriod, setRepaymentPeriod] = useState([6]);
  const interestRate = 10;
  const monthlyPayment = (loanAmount[0] * (1 + interestRate / 100)) / repaymentPeriod[0];
  const totalInterest = loanAmount[0] * (interestRate / 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">Micro Loans</h1>

      {/* Eligibility Card */}
      <div className="glass-card p-6 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-2xl">
              💰
            </div>
            <div>
              <p className="text-sm text-muted-foreground">You're eligible for</p>
              <p className="text-3xl font-bold gradient-text">{formatCurrency(100000)}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Interest Rate</p>
              <p className="font-semibold text-success">8-12% APY</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Repayment</p>
              <p className="font-semibold">3-12 months</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Collateral</p>
              <p className="font-semibold text-info">Crop NFTs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Calculator */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-semibold text-lg">Loan Calculator</h3>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">Loan Amount</label>
            <span className="font-semibold gradient-text">{formatCurrency(loanAmount[0])}</span>
          </div>
          <Slider
            value={loanAmount}
            onValueChange={setLoanAmount}
            min={10000}
            max={100000}
            step={5000}
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">Repayment Period</label>
            <span className="font-semibold">{repaymentPeriod[0]} months</span>
          </div>
          <Slider
            value={repaymentPeriod}
            onValueChange={setRepaymentPeriod}
            min={3}
            max={12}
            step={1}
          />
        </div>

        <div className="p-4 rounded-xl bg-card/50 space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Monthly Payment</span>
            <span className="font-semibold">{formatCurrency(monthlyPayment)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Interest</span>
            <span className="font-semibold text-warning">{formatCurrency(totalInterest)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-border">
            <span className="text-muted-foreground">Total Repayment</span>
            <span className="font-bold gradient-text">{formatCurrency(loanAmount[0] + totalInterest)}</span>
          </div>
        </div>

        <Button className="w-full gradient-primary border-0 h-12">
          Apply for Loan
        </Button>
      </div>
    </motion.div>
  );
};

const AIInsights = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">AI Insights</h1>
        <Button variant="outline" className="gap-2">
          <Brain className="w-4 h-4" />
          Refresh
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {mockAIInsights.map((insight, index) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">{insight.icon}</div>
              <span className={cn(
                'px-2 py-1 rounded-full text-xs font-medium capitalize',
                insight.priority === 'high' && 'bg-destructive/20 text-destructive',
                insight.priority === 'medium' && 'bg-warning/20 text-warning',
                insight.priority === 'low' && 'bg-info/20 text-info'
              )}>
                {insight.priority}
              </span>
            </div>
            <h3 className="font-semibold mb-2">{insight.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{insight.description}</p>
            {insight.actionText && (
              <Button size="sm" className="gradient-primary border-0">
                {insight.actionText}
              </Button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Market Trends */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-6">Market Price Trends</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { crop: 'Wheat', price: 32, trend: 5 },
            { crop: 'Rice', price: 85, trend: -2 },
            { crop: 'Tomatoes', price: 45, trend: 15 },
            { crop: 'Onions', price: 35, trend: 8 },
          ].map((item) => (
            <div key={item.crop} className="p-4 rounded-xl bg-card/50 text-center">
              <p className="text-muted-foreground text-sm mb-1">{item.crop}</p>
              <p className="text-xl font-bold">₹{item.price}/kg</p>
              <p className={cn(
                'text-sm flex items-center justify-center gap-1',
                item.trend > 0 ? 'text-success' : 'text-destructive'
              )}>
                {item.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                {Math.abs(item.trend)}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const SettingsSection = () => {
  const { wallet, connectWallet, disconnectWallet, user } = useAppStore();
  const { language, setLanguage } = useTranslation();
  const [showConsole, setShowConsole] = useState(false);
  const [logs, setLogs] = useState([
    { id: '1', type: 'info', message: '🚀 KisanChain Backend initialized', time: new Date().toLocaleTimeString() },
    { id: '2', type: 'success', message: '✅ Connected to QIE Blockchain (Mainnet)', time: new Date().toLocaleTimeString() },
    { id: '3', type: 'api', message: '📡 API Gateway ready - All endpoints active', time: new Date().toLocaleTimeString() },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl space-y-6"
    >
      <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>

      {/* Profile */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="font-semibold">Profile Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input defaultValue={user?.name || user?.email?.split('@')[0] || currentFarmer.name} className="input-glass" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input defaultValue={user?.email || ''} className="input-glass" disabled />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <Input defaultValue={currentFarmer.phone} className="input-glass" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <Input defaultValue={currentFarmer.location} className="input-glass" />
          </div>
        </div>
        <Button className="gradient-primary border-0">Save Changes</Button>
      </div>

      {/* Wallet */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="font-semibold">Wallet Settings</h3>
        <div className="flex items-center justify-between p-4 rounded-xl bg-card/50">
          <div>
            <p className="text-sm text-muted-foreground">Connected Address</p>
            <p className="font-mono">{wallet.isConnected ? wallet.address : 'Not connected'}</p>
          </div>
          <Button
            onClick={wallet.isConnected ? disconnectWallet : connectWallet}
            variant={wallet.isConnected ? 'destructive' : 'default'}
          >
            {wallet.isConnected ? 'Disconnect' : 'Connect'}
          </Button>
        </div>
      </div>

      {/* Language */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="font-semibold">Language</h3>
        <div className="flex gap-4">
          {[
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिंदी' },
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as 'en' | 'hi')}
              className={cn(
                'flex-1 py-3 rounded-xl font-medium transition-colors',
                language === lang.code
                  ? 'gradient-primary'
                  : 'bg-card border border-border hover:border-primary'
              )}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Developer Console */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">System Console</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowConsole(!showConsole)}
          >
            {showConsole ? 'Hide Console' : 'Show Console'}
          </Button>
        </div>
        
        {showConsole && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-gray-950 rounded-xl border border-gray-800 overflow-hidden"
          >
            {/* Console Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-200">Backend Console</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-emerald-400">● Connected</span>
                <span className="text-gray-400">QIE Mainnet</span>
              </div>
            </div>
            
            {/* Console Logs */}
            <div className="h-48 overflow-y-auto p-3 font-mono text-xs space-y-1">
              {logs.map((log) => (
                <div key={log.id} className="flex gap-2 text-gray-300">
                  <span className="text-gray-600">{log.time}</span>
                  <span>{log.message}</span>
                </div>
              ))}
            </div>
            
            {/* Console Footer */}
            <div className="px-4 py-2 bg-gray-900 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">KisanChain Backend v2.0</span>
              <button 
                onClick={() => setLogs([{ id: Date.now().toString(), type: 'info', message: '🔄 Logs cleared', time: new Date().toLocaleTimeString() }])}
                className="text-xs text-gray-500 hover:text-gray-300"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default FarmerDashboard;
