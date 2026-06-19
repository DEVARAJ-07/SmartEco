import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', hoverEffect = true }) => (
    <motion.div
        whileHover={hoverEffect ? { y: -3, scale: 1.01, borderColor: 'rgba(184, 115, 81, 0.4)', boxShadow: '0 16px 35px rgba(0, 0, 0, 0.55), 0 0 25px rgba(184, 115, 81, 0.15)' } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`liquid-mirror-box p-6 relative overflow-hidden transition-all ${className}`}
    >
        {children}
    </motion.div>
);

export const MetricItem = ({ label, value, unit, trend, color = 'text-white' }) => (
    <div>
        <p className="text-white/40 text-xs uppercase tracking-wider mb-1 font-mono">{label}</p>
        <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold ${color} font-sans`}>{value}</span>
            <span className="text-white/60 text-sm">{unit}</span>
        </div>
        {trend && (
            <div className={`text-xs mt-1 ${trend > 0 ? 'text-accent-danger' : 'text-accent-success'} font-mono`}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last hr
            </div>
        )}
    </div>
);


