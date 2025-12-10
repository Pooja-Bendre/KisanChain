import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ParticleBackground } from '@/components/ParticleBackground';
import { 
  ArrowRight, 
  Wallet, 
  TrendingUp, 
  Clock, 
  Shield, 
  Users, 
  Zap,
  CheckCircle,
  Cpu,
  Brain,
  Globe,
  Code
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartSidebar } from '@/components/CartSidebar';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';

const Index = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background relative">
      <ParticleBackground />
      <Navbar />
      <CartSidebar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Problems Section */}
      <ProblemsSection />
      
      {/* Solutions Section */}
      <SolutionsSection />
      
      {/* How It Works */}
      <HowItWorksSection />
      
      {/* Impact Metrics */}
      <MetricsSection />
      
      {/* Technology Stack */}
      <TechStackSection />
      
      {/* CTA Section */}
      <CTASection />
      
      <Footer />
    </div>
  );
};

const HeroSection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 text-8xl opacity-5 animate-float">🌾</div>
        <div className="absolute top-40 right-20 text-6xl opacity-5 animate-float" style={{ animationDelay: '1s' }}>🌽</div>
        <div className="absolute bottom-40 left-1/4 text-7xl opacity-5 animate-float" style={{ animationDelay: '2s' }}>🌿</div>
        <div className="absolute bottom-20 right-1/3 text-5xl opacity-5 animate-float" style={{ animationDelay: '3s' }}>🍚</div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <span className="animate-pulse w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm text-primary">{t.trust.qie}</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t.hero.title}{' '}
              <span className="gradient-text">{t.hero.titleHighlight}</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Link to="/farmer-dashboard">
                <Button size="lg" className="gradient-primary border-0 gap-2 pulse-glow text-base px-8">
                  {t.hero.launchDashboard}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button size="lg" variant="outline" className="gap-2 btn-glass text-base px-8">
                  {t.hero.exploreMarketplace}
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              {[t.trust.qie, t.trust.tps, t.trust.ai].map((badge, index) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/50 border border-border text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span className="text-muted-foreground">{badge}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-card p-8 relative">
              {/* Mock Dashboard Preview */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-card to-card-elevated border border-border relative">
                {/* Header */}
                <div className="flex items-center gap-3 p-4 border-b border-border">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                    <span className="text-sm">🌾</span>
                  </div>
                  <span className="font-semibold">Farmer Dashboard</span>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 p-4">
                  {[
                    { label: t.hero.farmers, value: '600M+', icon: Users, color: 'primary' },
                    { label: t.hero.earnings, value: '52%', icon: TrendingUp, color: 'success' },
                    { label: t.hero.finality, value: '1 sec', icon: Zap, color: 'warning' },
                    { label: 'TPS', value: '25K+', icon: Cpu, color: 'info' },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="glass p-4 rounded-xl"
                    >
                      <stat.icon className={`w-5 h-5 text-${stat.color} mb-2`} />
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-4 py-2 rounded-xl gradient-primary text-sm font-medium shadow-xl"
              >
                🎨 Pre-Harvest NFT
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-success text-success-foreground text-sm font-medium shadow-xl"
              >
                ✓ Instant Payment
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProblemsSection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const problems = [
    { icon: '💰', ...t.problems.middlemen },
    { icon: '⏰', ...t.problems.payment },
    { icon: '📉', ...t.problems.price },
    { icon: '🏦', ...t.problems.credit },
  ];

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t.problems.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.problems.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="feature-card text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform">
                {problem.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{problem.description}</p>
              <span className="inline-block px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-semibold">
                {problem.stat}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SolutionsSection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const solutions = [
    { icon: '🎨', ...t.solutions.nft, color: 'primary' },
    { icon: '🤖', ...t.solutions.ai, color: 'info' },
    { icon: '🪪', ...t.solutions.did, color: 'secondary' },
    { icon: '📜', ...t.solutions.escrow, color: 'success' },
    { icon: '🏦', ...t.solutions.lending, color: 'warning' },
    { icon: '📍', ...t.solutions.tracking, color: 'accent' },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t.solutions.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.solutions.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="feature-card group"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl gradient-primary/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {solution.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{solution.title}</h3>
                  <p className="text-muted-foreground text-sm">{solution.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const steps = [
    { number: 1, icon: '📱', ...t.howItWorks.step1 },
    { number: 2, icon: '🌾', ...t.howItWorks.step2 },
    { number: 3, icon: '📜', ...t.howItWorks.step3 },
    { number: 4, icon: '💰', ...t.howItWorks.step4 },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t.howItWorks.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className="flex items-start gap-6 mb-12 last:mb-0 relative"
            >
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold shadow-lg glow-primary">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-20 bg-gradient-to-b from-primary to-transparent mt-4" />
                )}
              </div>
              
              {/* Content */}
              <div className="flex-1 glass-card p-6 mt-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{step.icon}</span>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MetricsSection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const metrics = [
    { value: 52, suffix: '%', label: t.metrics.income, icon: TrendingUp },
    { value: 1, suffix: ' sec', label: t.metrics.payment, icon: Zap },
    { value: 100, suffix: '%', label: t.metrics.transparency, icon: Shield },
    { value: 60, suffix: '%', label: t.metrics.advance, icon: Wallet },
    { value: 600, suffix: 'M+', label: t.metrics.reach, icon: Users },
    { value: 12, suffix: '%', label: t.metrics.lending, icon: Clock },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t.metrics.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="stat-card text-center"
            >
              <metric.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter end={metric.value} suffix={metric.suffix} />
              </p>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechStackSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const techStack = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'QIE Blockchain',
      features: ['25,000+ TPS', 'DPoS Consensus', 'Near-zero fees', '1-second finality'],
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Gemini AI',
      features: ['Price prediction', 'Market analysis', 'Demand forecasting', 'Smart insights'],
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Web3 Tech',
      features: ['Smart Contracts', 'NFT Tokenization', 'Decentralized ID', 'Secure Escrow'],
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Modern Stack',
      features: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
  ];

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Powered By Cutting-Edge Technology
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="feature-card text-center"
            >
              <div className="w-16 h-16 rounded-2xl gradient-primary/20 flex items-center justify-center text-primary mb-4 mx-auto">
                {tech.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{tech.title}</h3>
              <ul className="space-y-2">
                {tech.features.map((feature) => (
                  <li key={feature} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          className="glass-card p-8 md:p-16 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t.cta.title}
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            {t.cta.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/farmer-dashboard">
              <Button size="lg" className="gradient-primary border-0 gap-2 text-base px-8 pulse-glow">
                🌾 {t.cta.farmer}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button size="lg" variant="outline" className="gap-2 btn-glass text-base px-8">
                🛒 {t.cta.buyer}
              </Button>
            </Link>
          </div>

          {/* Live Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <AnimatedCounter end={1247} /> Active Farmers
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <AnimatedCounter end={3842} prefix="₹" suffix="K" /> Volume Today
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
              <AnimatedCounter end={156} /> Orders This Hour
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Index;
