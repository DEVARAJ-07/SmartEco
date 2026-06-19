import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building, BookOpen, Droplets, FlaskConical, Coffee, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import ResourceMonitorPopup from './ResourceMonitorPopup';

const icons = {
    Building, BookOpen, Droplets, FlaskConical, Coffee
};

const LocationCard = ({ location, onClick }) => {
    const Icon = icons[location.icon] || Building;
    const isCritical = location.status === 'critical';
    const isResolving = location.status === 'resolving';
    const isSafe = location.status === 'safe';

    return (
        <div className={`relative p-4 rounded-xl border transition-all duration-500 overflow-hidden transform
            ${isCritical ? 'bg-red-500/10 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)] scale-105 ring-2 ring-red-500' :
                isResolving ? 'bg-orange-500/10 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.2)]' :
                    isSafe ? 'bg-green-500/10 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]' :
                        'bg-white/5 border-white/10 hover:border-white/20'}`}>

            {/* Red Pulse Overlay */}
            {isCritical && (
                <div className="absolute inset-0 bg-red-500/5 animate-pulse" />
            )}

            <div className="flex justify-between items-start mb-3 relative z-10">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-colors duration-300
                        ${isCritical ? 'bg-red-500 text-white' :
                            isResolving ? 'bg-orange-500 text-white' :
                                isSafe ? 'bg-green-500 text-white' :
                                    'bg-white/10 text-gray-300'}`}>
                        <Icon size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm leading-tight">{location.name}</h4>
                        <p className="text-[10px] text-gray-500 uppercase font-mono">{location.id}</p>
                    </div>
                </div>
            </div>

            {/* Status Badge - Prominent */}
            <div className="mb-3 h-6">
                <AnimatePresence mode="wait">
                    {isCritical && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                            className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 w-fit"
                        >
                            <AlertTriangle size={12} /> CRITICAL ALERT
                        </motion.div>
                    )}
                    {isResolving && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                            className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 w-fit"
                        >
                            <Zap size={12} className="animate-spin-slow" /> AI ACTING...
                        </motion.div>
                    )}
                    {isSafe && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                            className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 w-fit"
                        >
                            <CheckCircle size={12} /> SECURED
                        </motion.div>
                    )}
                    {!isCritical && !isResolving && !isSafe && (
                        <div className="text-xs text-green-400/50 font-mono flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> SYSTEM NORMAL
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-1 mb-3 relative z-10 text-[10px] text-gray-400 border-t border-white/5 pt-2">
                <div className="text-center border-r border-white/5">
                    <span className="block mb-0.5">Energy</span>
                    <span className={`font-mono text-sm block ${isCritical && location.metrics.energy > 500 ? 'text-red-400 font-bold' : 'text-white'}`}>
                        {location.metrics.energy.toFixed(0)}W
                    </span>
                </div>
                <div className="text-center border-r border-white/5">
                    <span className="block mb-0.5">Water</span>
                    <span className={`font-mono text-sm block ${isCritical && location.metrics.water > 50 ? 'text-blue-400 font-bold' : 'text-white'}`}>
                        {location.metrics.water.toFixed(1)}L
                    </span>
                </div>
                <div className="text-center">
                    <span className="block mb-0.5">Waste</span>
                    <span className={`font-mono text-sm block ${isCritical && location.metrics.waste > 90 ? 'text-orange-400 font-bold' : 'text-white'}`}>
                        {location.metrics.waste.toFixed(0)}%
                    </span>
                </div>
            </div>

            {/* Action Text - The Magic Moment Message */}
            <AnimatePresence>
                {(location.alert || location.action) && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`text-xs p-2 rounded border border-l-2 relative overflow-hidden
                            ${isCritical ? 'bg-red-500/10 border-red-500/20 border-l-red-500 text-red-200' :
                                isSafe ? 'bg-green-500/10 border-green-500/20 border-l-green-500 text-green-200' :
                                    'bg-orange-500/10 border-orange-500/20 border-l-orange-500 text-orange-200'}`}
                    >
                        {isCritical ? location.alert : location.action}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const CampusMap = ({ data }) => {
    const [selectedResource, setSelectedResource] = useState(null);
    const [selectedValue, setSelectedValue] = useState(0);

    // Graceful fallback if data isn't ready
    if (!data?.locations) return (
        <div className="p-8 border border-white/10 rounded-xl bg-white/5 text-center text-gray-500 animate-pulse">
            Initializing Digital Twin Map...
        </div>
    );

    const locs = Object.values(data.locations);
    const savings = data.savings;

    const handleCardClick = (location) => {
        // Determine which resource to show based on highest value or alert
        if (location.metrics.waste > 85) {
            setSelectedResource('waste');
            setSelectedValue(location.metrics.waste);
        } else if (location.metrics.water > 50) {
            setSelectedResource('water');
            setSelectedValue(location.metrics.water);
        } else {
            setSelectedResource('energy');
            setSelectedValue(location.metrics.energy);
        }
    };

    return (
        <div className="space-y-4 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 pb-2">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Zap className="text-yellow-400 fill-current" size={20} />
                        Digital Twin Campus Map
                    </h2>
                    <p className="text-gray-400 text-xs mt-1">AI-Driven Autonomous Response System</p>
                </div>
                <div className="flex gap-2 text-xs font-mono flex-wrap">
                    <div className="bg-blue-500/10 px-3 py-1.5 rounded border border-blue-500/20 text-blue-300 flex items-center gap-2">
                        <Droplets size={12} /> {savings.water_l.toFixed(1)}L Saved
                    </div>
                    <div className="bg-yellow-500/10 px-3 py-1.5 rounded border border-yellow-500/20 text-yellow-300 flex items-center gap-2">
                        <Zap size={12} /> {savings.energy_w.toFixed(0)}Wh Saved
                    </div>
                    <div className="bg-green-500/10 px-3 py-1.5 rounded border border-green-500/20 text-green-300 flex items-center gap-2">
                        <CheckCircle size={12} /> {savings.waste_kg.toFixed(1)}kg Saved
                    </div>
                </div>
            </div>

            {/* Grid Map */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {locs.map((loc) => (
                    <div key={loc.id} onClick={() => handleCardClick(loc)} className="cursor-pointer">
                        <LocationCard location={loc} />
                    </div>
                ))}
            </div>

            {/* Resource Monitor Popup */}
            <AnimatePresence>
                {selectedResource && (
                    <ResourceMonitorPopup
                        resource={selectedResource}
                        currentValue={selectedValue}
                        onClose={() => setSelectedResource(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default CampusMap;
