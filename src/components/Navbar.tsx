import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wallet, Globe, ShoppingCart, LogIn, LogOut, User } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useAppStore, truncateAddress } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthService } from '@/lib/mockBackend';
import { useToast } from '@/hooks/use-toast';

export const Navbar = () => {
  const { t, language, toggleLanguage } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, setUser, wallet, connectWallet, disconnectWallet, cart, setCartOpen, isMobileMenuOpen, setMobileMenuOpen } = useAppStore();

  const handleLogout = async () => {
    await AuthService.signOut();
    setUser(null);
    toast({ title: 'Logged out', description: 'See you soon!' });
    navigate('/');
  };

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/marketplace', label: t.nav.marketplace },
    { href: '/farmer-dashboard', label: t.nav.dashboard },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-navbar">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-xl">🌾</span>
            </div>
            <span className="text-xl font-bold gradient-text">KisanChain</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'relative py-2 text-sm font-medium transition-colors',
                  isActive(link.href) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 gradient-primary rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/50 border border-border hover:bg-card transition-colors text-sm"
            >
              <Globe className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full bg-card/50 border border-border hover:bg-card transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-primary text-xs flex items-center justify-center font-semibold">
                  {cart.length}
                </span>
              )}
            </button>

            {/* User Auth Button */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/50 border border-border">
                  <User className="w-4 h-4 text-primary" />
                  <span className="text-sm truncate max-w-[100px]">{user.name || user.email.split('@')[0]}</span>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => navigate('/auth')}
                className="hidden sm:flex gap-2 gradient-primary border-0 hover:opacity-90"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            )}

            {/* Wallet Button */}
            <Button
              onClick={wallet.isConnected ? disconnectWallet : connectWallet}
              variant={wallet.isConnected ? "outline" : "default"}
              size="icon"
              className={cn(
                "hidden sm:flex",
                !wallet.isConnected && "gradient-primary border-0 hover:opacity-90"
              )}
            >
              <Wallet className="w-4 h-4" />
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-card/50 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block py-3 px-4 rounded-xl transition-colors',
                    isActive(link.href)
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-card/50'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={toggleLanguage}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-card/50 border border-border"
                >
                  <Globe className="w-4 h-4" />
                  <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
                </button>
                {user ? (
                  <Button onClick={handleLogout} variant="outline" className="flex-1">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                ) : (
                  <Button onClick={() => { navigate('/auth'); setMobileMenuOpen(false); }} className="flex-1 gradient-primary border-0">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
