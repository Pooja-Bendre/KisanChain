import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Star, MapPin, Calendar, ShoppingCart, Eye, Sparkles } from 'lucide-react';
import { Crop } from '@/lib/data';
import { useAppStore, formatCurrency } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductCardProps {
  crop: Crop;
  onQuickView?: (crop: Crop) => void;
  delay?: number;
}

export const ProductCard = ({ crop, onQuickView, delay = 0 }: ProductCardProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { addToCart } = useAppStore();
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    addToCart({
      id: crop.id,
      name: crop.name,
      price: crop.pricePerKg,
      quantity: 1,
      unit: 'kg',
      image: crop.image,
      farmer: crop.farmer.name,
      location: crop.location,
    });
    setIsAdding(false);
    toast.success(`${crop.name} added to cart!`, {
      icon: '🛒',
      description: `by ${crop.farmer.name}`,
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast(isLiked ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isLiked ? '💔' : '❤️',
    });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -5 }}
      className="product-card group relative"
    >
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 shimmer rounded-2xl" />
      </div>

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={crop.image}
          alt={crop.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {crop.isNFT && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="badge-nft flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              NFT
            </motion.span>
          )}
          {crop.certifications.includes('Organic') && (
            <span className="badge-organic">🌿 Organic</span>
          )}
          {crop.certifications.includes('GI Tagged') && (
            <span className="badge-gi">🏷️ GI Tagged</span>
          )}
          {crop.certifications.includes('Premium') && (
            <span className="badge-premium">⭐ Premium</span>
          )}
        </div>

        {/* Wishlist */}
        <motion.button 
          onClick={handleLike}
          whileTap={{ scale: 0.8 }}
          className={cn(
            "absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-all",
            isLiked 
              ? "bg-destructive text-destructive-foreground" 
              : "bg-background/80 opacity-0 group-hover:opacity-100 hover:bg-primary hover:text-primary-foreground"
          )}
        >
          <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
        </motion.button>

        {/* Quick view on hover */}
        {onQuickView && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all px-4 py-2 rounded-full bg-background/90 backdrop-blur-sm text-sm font-medium flex items-center gap-2 hover:bg-primary hover:text-primary-foreground"
            onClick={() => onQuickView(crop)}
          >
            <Eye className="w-4 h-4" />
            Quick View
          </motion.button>
        )}

        {/* AI Badge */}
        {crop.aiSuggestedPrice && (
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
            className="absolute bottom-3 right-3 badge-ai flex items-center gap-1"
          >
            <span>🤖</span>
            <span>AI Verified</span>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Farmer Info */}
        <div className="flex items-center gap-2">
          <motion.img
            src={crop.farmer.avatar}
            alt={crop.farmer.name}
            className="w-8 h-8 rounded-full border-2 border-primary/30"
            whileHover={{ scale: 1.1, borderColor: 'hsl(var(--primary))' }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{crop.farmer.name}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="w-3 h-3 text-warning fill-warning" />
              <span>{crop.farmer.rating}</span>
              {crop.farmer.verified && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-1 text-info flex items-center gap-0.5"
                >
                  ✓ Verified
                </motion.span>
              )}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <motion.span 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              {crop.emoji}
            </motion.span>
            <span className="truncate">{crop.name}</span>
          </h3>
          <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {crop.location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {crop.harvestDate}
            </span>
          </div>
        </div>

        {/* Quantity & Stock */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{crop.quantity.toLocaleString()} {crop.unit} available</span>
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={cn(
              'px-2 py-0.5 rounded-full text-xs font-medium',
              crop.status === 'active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
            )}
          >
            {crop.status === 'active' ? '✓ In Stock' : '⏳ Pending'}
          </motion.span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div>
            <motion.p 
              className="text-2xl font-bold gradient-text"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.2 }}
            >
              {formatCurrency(crop.pricePerKg)}
            </motion.p>
            <p className="text-xs text-muted-foreground">per {crop.unit}</p>
          </div>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={cn(
                "gradient-primary border-0 gap-2 transition-all",
                isAdding && "opacity-70"
              )}
            >
              {isAdding ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                >
                  <ShoppingCart className="w-4 h-4" />
                </motion.div>
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
              {isAdding ? 'Adding...' : 'Add'}
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
