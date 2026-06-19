import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, BookOpen, Droplets, FlaskConical, Coffee, AlertTriangle, CheckCircle, Zap } from 'lucide-react';

const icons = {
    Building: Building2,
    BookOpen,
    Droplets,
    FlaskConical,
    Coffee
};

// Metadata for matching digital twin node with level breakdown drawer
const blocksMetadata = {
    'A': { id: 'A', name: 'Academic Block A', floors: 4, type: 'academic', desc: 'Main Academic Block (G+3)' },
    'B': { id: 'B', name: 'Academic Block B', floors: 4, type: 'academic', desc: 'Engineering Dept (G+3)' },
    'C': { id: 'C', name: 'Science Block C', floors: 5, type: 'academic', desc: 'Science Labs (G+4)' },
    'D': { id: 'D', name: 'Research Center D', floors: 6, type: 'academic', desc: 'Research Center (G+5)' },
    'LIB': { id: 'LIB', name: 'Central Library', floors: 1, type: 'facility', desc: 'Central Library Archives' },
    'AUD': { id: 'AUD', name: 'Auditorium Complex', floors: 2, type: 'facility', desc: 'Main Auditorium Complex' },
    'CAN': { id: 'CAN', name: 'Campus Canteen', floors: 2, type: 'utility', desc: 'Food Court & Cafeteria' },
    'HOS': { id: 'HOS', name: 'Student Hostel', floors: 7, type: 'residential', desc: 'Student Housing (G+6)' }
};

const LocationCard = ({ location, onClick }) => {
    const Icon = icons[location.icon] || Building2;
    const isCritical = location.status === 'critical';
    const isResolving = location.status === 'resolving';
    const isSafe = location.status === 'safe';

    return (
        <div 
            onClick={onClick}
            className={`relative p-3.5 rounded-xl border text-left transition-colors duration-200 cursor-pointer overflow-hidden
                ${isCritical ? 'bg-red-500/10 border-red-500/50 shadow-md shadow-red-500/5' :
                  isResolving ? 'bg-orange-500/10 border-orange-500/50' :
                  isSafe ? 'bg-green-500/10 border-green-500/50' :
                  'bg-white/5 border-white/5 hover:border-white/20'}`}
        >
            <div className="flex justify-between items-start mb-2 relative z-10">
                <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded transition-colors duration-300
                        ${isCritical ? 'bg-red-500 text-white' :
                          isResolving ? 'bg-orange-500 text-white' :
                          isSafe ? 'bg-green-500 text-white' :
                          'bg-white/10 text-gray-300'}`}>
                        <Icon size={16} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-xs leading-tight">{location.name}</h4>
                        <p className="text-[9px] text-gray-500 font-mono font-bold uppercase tracking-wider">{location.id}</p>
                    </div>
                </div>
            </div>

            {/* Status Alert Badge */}
            <div className="mb-2 h-5">
                <AnimatePresence mode="wait">
                    {isCritical && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="bg-red-500/20 text-red-400 text-[9px] font-bold px-1.5 py-0.5 rounded border border-red-500/30 flex items-center gap-1 w-fit"
                        >
                            <AlertTriangle size={10} /> CRITICAL
                        </motion.div>
                    )}
                    {isResolving && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="bg-orange-500/20 text-orange-400 text-[9px] font-bold px-1.5 py-0.5 rounded border border-orange-500/30 flex items-center gap-1 w-fit"
                        >
                            <Zap size={10} className="animate-pulse" /> AI FIXING
                        </motion.div>
                    )}
                    {isSafe && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="bg-green-500/20 text-green-400 text-[9px] font-bold px-1.5 py-0.5 rounded border border-green-500/30 flex items-center gap-1 w-fit"
                        >
                            <CheckCircle size={10} /> SECURED
                        </motion.div>
                    )}
                    {!isCritical && !isResolving && !isSafe && (
                        <div className="text-[9px] text-green-500/60 font-mono flex items-center gap-1 font-bold">
                            <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" /> ONLINE
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-0.5 text-[9px] text-gray-400 border-t border-white/5 pt-1.5 font-mono">
                <div>
                    <span className="block text-[8px] text-gray-500">Power</span>
                    <span className="text-white font-bold">{location.metrics.energy.toFixed(0)}W</span>
                </div>
                <div>
                    <span className="block text-[8px] text-gray-500">Water</span>
                    <span className="text-white font-bold">{location.metrics.water.toFixed(1)}L</span>
                </div>
                <div>
                    <span className="block text-[8px] text-gray-500">Waste</span>
                    <span className="text-white font-bold">{location.metrics.waste.toFixed(0)}%</span>
                </div>
            </div>

            {/* Action Text Banner */}
            <AnimatePresence>
                {(location.alert || location.action) && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`text-[9px] mt-2 p-1 rounded border-l-2 leading-tight
                            ${isCritical ? 'bg-red-500/10 border-red-500/30 border-l-red-500 text-red-300' :
                              isSafe ? 'bg-green-500/10 border-green-500/30 border-l-green-500 text-green-300' :
                              'bg-orange-500/10 border-orange-500/30 border-l-orange-500 text-orange-300'}`}
                    >
                        {isCritical ? location.alert : location.action}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const CampusMap = ({ data, onSelectBlock }) => {
    // Graceful fallback if data isn't ready
    if (!data?.locations) {
        return (
            <div className="p-8 border border-white/5 rounded-xl bg-white/5 text-center text-gray-500 animate-pulse text-xs font-mono">
                INITIALIZING DIGITAL TWIN FLOW ENGINE...
            </div>
        );
    }

    const locs = Object.values(data.locations);

    const handleBlockClick = (loc) => {
        const metadata = blocksMetadata[loc.id] || {
            id: loc.id,
            name: loc.name,
            floors: 3,
            type: 'facility',
            desc: `Digital Twin node: ${loc.name}`
        };
        onSelectBlock(metadata);
    };

    return (
        <div className="h-full flex flex-col justify-between space-y-3">
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <div>
                    <h3 className="text-xs font-bold text-white tracking-wide uppercase font-mono">Digital Twin Campus Map</h3>
                    <p className="text-[10px] text-gray-500">Autonomous response network nodes</p>
                </div>
                <div className="flex gap-1.5 text-[9px] font-mono">
                    <span className="bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 text-blue-400">
                        {data.savings.water_l.toFixed(0)}L Saved
                    </span>
                    <span className="bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20 text-yellow-400">
                        {data.savings.energy_w.toFixed(0)}Wh Saved
                    </span>
                </div>
            </div>

            {/* Grid Map */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 overflow-y-auto max-h-[300px] scrollbar-hide pr-1">
                {locs.map((loc) => (
                    <LocationCard 
                        key={loc.id} 
                        location={loc} 
                        onClick={() => handleBlockClick(loc)} 
                    />
                ))}
            </div>
        </div>
    );
};

export default CampusMap;
