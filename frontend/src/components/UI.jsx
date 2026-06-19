import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', hoverEffect = true }) => (
    <motion.div
<<<<<<< HEAD
        whileHover={hoverEffect ? { y: -3, scale: 1.01, borderColor: 'rgba(184, 115, 81, 0.4)', boxShadow: '0 16px 35px rgba(0, 0, 0, 0.55), 0 0 25px rgba(184, 115, 81, 0.15)' } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`liquid-mirror-box p-6 relative overflow-hidden transition-all ${className}`}
    >
=======
        whileHover={hoverEffect ? { y: -5, boxShadow: '0 10px 40px -10px rgba(0,242,255,0.1)' } : {}}
        className={`bg-glass-dark/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 relative overflow-hidden ${className}`}
    >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-primary/0 via-accent-primary/50 to-accent-primary/0 opacity-0 transition-opacity hover:opacity-100" />
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
        {children}
    </motion.div>
);

export const MetricItem = ({ label, value, unit, trend, color = 'text-white' }) => (
    <div>
<<<<<<< HEAD
        <p className="text-white/40 text-xs uppercase tracking-wider mb-1 font-mono">{label}</p>
        <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold ${color} font-sans`}>{value}</span>
            <span className="text-white/60 text-sm">{unit}</span>
        </div>
        {trend && (
            <div className={`text-xs mt-1 ${trend > 0 ? 'text-accent-danger' : 'text-accent-success'} font-mono`}>
=======
        <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{label}</p>
        <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold ${color}`}>{value}</span>
            <span className="text-white/60 text-sm">{unit}</span>
        </div>
        {trend && (
            <div className={`text-xs mt-1 ${trend > 0 ? 'text-accent-danger' : 'text-accent-success'}`}>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last hr
            </div>
        )}
    </div>
);
<<<<<<< HEAD


=======
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
