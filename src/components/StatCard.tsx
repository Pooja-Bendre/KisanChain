import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
  delay?: number;
}

export const StatCard = ({ icon, label, value, trend, className, delay = 0 }: StatCardProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={cn('stat-card', className)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl gradient-primary/20 flex items-center justify-center text-primary">
          {icon}
        </div>
        {trend && (
          <span
            className={cn(
              'px-2 py-1 rounded-full text-xs font-medium',
              trend.isPositive ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'
            )}
          >
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <p className="text-2xl md:text-3xl font-bold">{value}</p>
    </motion.div>
  );
};
