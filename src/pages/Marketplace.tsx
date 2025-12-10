import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Search, 
  Mic,
  Filter,
  Grid3X3,
  List,
  X,
  ChevronDown,
  Star,
  SlidersHorizontal
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartSidebar } from '@/components/CartSidebar';
import { ProductCard } from '@/components/ProductCard';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { mockCrops, cropCategories, indianStates } from '@/lib/data';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

const Marketplace = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCertifications, setSelectedCertifications] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);

  const certifications = ['Organic', 'Farm Fresh', 'Pesticide Free', 'GI Tagged'];

  const filteredCrops = mockCrops.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategories.length === 0 || 
      selectedCategories.includes(crop.category);
    
    const matchesCertification = selectedCertifications.length === 0 ||
      crop.certifications.some(c => selectedCertifications.includes(c));
    
    const matchesState = selectedStates.length === 0 ||
      selectedStates.includes(crop.state);
    
    const matchesPrice = crop.pricePerKg >= priceRange[0] && crop.pricePerKg <= priceRange[1];

    return matchesSearch && matchesCategory && matchesCertification && matchesState && matchesPrice;
  });

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedCertifications([]);
    setSelectedStates([]);
    setPriceRange([0, 200]);
  };

  const activeFiltersCount = selectedCategories.length + 
    selectedCertifications.length + 
    selectedStates.length + 
    (priceRange[0] !== 0 || priceRange[1] !== 200 ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartSidebar />
      
      {/* Hero */}
      <section className="pt-24 pb-8 md:pt-32 md:pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Farm Fresh <span className="gradient-text">Marketplace</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover pre-harvest NFTs directly from verified farmers across India
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.marketplace.searchPlaceholder}
                className="pl-12 pr-12 h-14 text-base input-glass rounded-2xl"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full gradient-primary flex items-center justify-center hover:opacity-90 transition-opacity">
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 md:gap-12"
          >
            {[
              { value: 1247, label: 'Verified Farmers', icon: '👨‍🌾' },
              { value: 8420, label: 'Products Listed', icon: '🌾' },
              { value: 25680, label: 'Orders Delivered', icon: '📦' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <p className="text-xl font-bold gradient-text">
                    <AnimatedCounter end={stat.value} />+
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="glass-card p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    {t.marketplace.filters}
                  </h3>
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-primary hover:underline"
                    >
                      {t.marketplace.clearAll}
                    </button>
                  )}
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">{t.marketplace.category}</h4>
                  <div className="space-y-2">
                    {cropCategories.map((cat) => (
                      <label
                        key={cat.id}
                        className="flex items-center gap-3 cursor-pointer hover:bg-card/50 p-2 rounded-lg transition-colors"
                      >
                        <Checkbox
                          checked={selectedCategories.includes(cat.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedCategories([...selectedCategories, cat.id]);
                            } else {
                              setSelectedCategories(selectedCategories.filter(c => c !== cat.id));
                            }
                          }}
                        />
                        <span className="text-lg">{cat.emoji}</span>
                        <span className="text-sm">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">{t.marketplace.priceRange}</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={200}
                    step={5}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}/kg</span>
                    <span>₹{priceRange[1]}/kg</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">{t.marketplace.certification}</h4>
                  <div className="space-y-2">
                    {certifications.map((cert) => (
                      <label
                        key={cert}
                        className="flex items-center gap-3 cursor-pointer hover:bg-card/50 p-2 rounded-lg transition-colors"
                      >
                        <Checkbox
                          checked={selectedCertifications.includes(cert)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedCertifications([...selectedCertifications, cert]);
                            } else {
                              setSelectedCertifications(selectedCertifications.filter(c => c !== cert));
                            }
                          }}
                        />
                        <span className="text-sm">{cert}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* States */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">{t.marketplace.location}</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-hide">
                    {indianStates.slice(0, 8).map((state) => (
                      <label
                        key={state}
                        className="flex items-center gap-3 cursor-pointer hover:bg-card/50 p-2 rounded-lg transition-colors"
                      >
                        <Checkbox
                          checked={selectedStates.includes(state)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedStates([...selectedStates, state]);
                            } else {
                              setSelectedStates(selectedStates.filter(s => s !== state));
                            }
                          }}
                        />
                        <span className="text-sm">{state}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button className="w-full gradient-primary border-0">
                  {t.marketplace.applyFilters}
                </Button>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">
                    Showing <span className="text-foreground font-medium">{filteredCrops.length}</span> products
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    onClick={() => setIsFilterOpen(true)}
                    className="lg:hidden gap-2"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <span className="w-5 h-5 rounded-full gradient-primary text-xs flex items-center justify-center">
                        {activeFiltersCount}
                      </span>
                    )}
                  </Button>

                  {/* Sort Dropdown */}
                  <Button variant="outline" className="gap-2">
                    Sort by
                    <ChevronDown className="w-4 h-4" />
                  </Button>

                  {/* View Toggle */}
                  <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-card border border-border">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={cn(
                        'p-2 rounded-md transition-colors',
                        viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-card-elevated'
                      )}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={cn(
                        'p-2 rounded-md transition-colors',
                        viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-card-elevated'
                      )}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCategories.map((cat) => {
                    const category = cropCategories.find(c => c.id === cat);
                    return (
                      <span
                        key={cat}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                      >
                        {category?.emoji} {category?.name}
                        <button
                          onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== cat))}
                          className="ml-1 hover:text-primary-foreground"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                  {selectedCertifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success/10 text-success text-sm"
                    >
                      {cert}
                      <button
                        onClick={() => setSelectedCertifications(selectedCertifications.filter(c => c !== cert))}
                        className="ml-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedStates.map((state) => (
                    <span
                      key={state}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-info/10 text-info text-sm"
                    >
                      {state}
                      <button
                        onClick={() => setSelectedStates(selectedStates.filter(s => s !== state))}
                        className="ml-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Featured Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 mb-8 relative overflow-hidden"
              >
                <div className="absolute inset-0 gradient-primary opacity-10" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-2xl">
                      🎨
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">Pre-Harvest NFT Sale</h3>
                      <p className="text-muted-foreground text-sm">Lock prices early & get 40-60% advance payment</p>
                    </div>
                  </div>
                  <Button className="gradient-primary border-0">Explore NFTs</Button>
                </div>
              </motion.div>

              {/* Products Grid */}
              {filteredCrops.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-card flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters or search query</p>
                  <Button onClick={clearFilters} variant="outline">
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className={cn(
                  'grid gap-6',
                  viewMode === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
                )}>
                  {filteredCrops.map((crop, index) => (
                    <ProductCard key={crop.id} crop={crop} delay={index * 0.05} />
                  ))}
                </div>
              )}

              {/* Load More */}
              {filteredCrops.length > 0 && (
                <div className="text-center mt-12">
                  <Button variant="outline" size="lg" className="gap-2">
                    Load More Products
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-background border-t border-border rounded-t-3xl z-50 lg:hidden max-h-[80vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Filters</h3>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="p-2 rounded-lg hover:bg-card transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Filter content similar to desktop */}
                <div className="space-y-6">
                  {/* Categories */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">{t.marketplace.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {cropCategories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            if (selectedCategories.includes(cat.id)) {
                              setSelectedCategories(selectedCategories.filter(c => c !== cat.id));
                            } else {
                              setSelectedCategories([...selectedCategories, cat.id]);
                            }
                          }}
                          className={cn(
                            'px-4 py-2 rounded-full text-sm transition-colors',
                            selectedCategories.includes(cat.id)
                              ? 'gradient-primary text-primary-foreground'
                              : 'bg-card border border-border hover:border-primary'
                          )}
                        >
                          {cat.emoji} {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">{t.marketplace.priceRange}</h4>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={0}
                      max={200}
                      step={5}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹{priceRange[0]}/kg</span>
                      <span>₹{priceRange[1]}/kg</span>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">{t.marketplace.certification}</h4>
                    <div className="flex flex-wrap gap-2">
                      {certifications.map((cert) => (
                        <button
                          key={cert}
                          onClick={() => {
                            if (selectedCertifications.includes(cert)) {
                              setSelectedCertifications(selectedCertifications.filter(c => c !== cert));
                            } else {
                              setSelectedCertifications([...selectedCertifications, cert]);
                            }
                          }}
                          className={cn(
                            'px-4 py-2 rounded-full text-sm transition-colors',
                            selectedCertifications.includes(cert)
                              ? 'bg-success text-success-foreground'
                              : 'bg-card border border-border hover:border-success'
                          )}
                        >
                          {cert}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <Button variant="outline" onClick={clearFilters} className="flex-1">
                    Clear All
                  </Button>
                  <Button onClick={() => setIsFilterOpen(false)} className="flex-1 gradient-primary border-0">
                    Apply Filters
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Marketplace;
