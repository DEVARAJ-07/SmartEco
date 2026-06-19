import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Users, Thermometer, Zap, Droplets, Trash2, Building2 } from 'lucide-react';
import { GlassCard } from './UI';

const BlockDetailDrawer = ({ block, onClose }) => {
    const [floorData, setFloorData] = useState([]);

    useEffect(() => {
        if (!block) return;
        
        // Generate simulated floor-wise data matching the selected block
        const floors = [];
        for (let i = 0; i < block.floors; i++) {
            let floorName;
            if (block.id === 'AUD') {
                floorName = i === 0 ? 'Auditorium Block A' : 'Auditorium Block B';
            } else {
                floorName = i === 0 ? 'Ground Floor' : `Floor ${i}`;
            }

            const multiplier = block.type === 'academic' ? 1.2 : block.type === 'residential' ? 1.5 : 0.8;

            floors.push({
                floor: floorName,
                energy: Math.floor(Math.random() * 50 * multiplier) + 20,
                water: Math.floor(Math.random() * 20 * multiplier) + 5,
                waste: Math.floor(Math.random() * 30 * multiplier) + 10,
                temp: (20 + Math.random() * 5).toFixed(1),
                hvac: Math.random() > 0.3 ? 'ON' : 'ECO',
                occupancy: Math.floor(Math.random() * 40) + 10
            });
        }
        setFloorData(floors);
    }, [block]);

    if (!block) return null;

    const totalEnergy = floorData.reduce((sum, f) => sum + f.energy, 0);
    const totalWater = floorData.reduce((sum, f) => sum + f.water, 0);
    const totalOccupancy = floorData.reduce((sum, f) => sum + f.occupancy, 0);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[100] flex justify-end"
            onClick={onClose}
        >
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#080a16] border-l border-white/10 w-full sm:w-[600px] h-full overflow-hidden flex flex-col shadow-2xl relative"
            >
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-start bg-gradient-to-r from-purple-950/20 to-transparent">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                            <Building2 size={32} className="text-purple-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white leading-tight">{block.name}</h2>
                            <p className="text-xs text-gray-400 mt-0.5">{block.desc}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                    {/* Aggregated Quick Stats */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-left">
                            <span className="text-[10px] text-gray-500 block uppercase font-mono">Occupancy</span>
                            <span className="text-base font-bold text-white">{totalOccupancy} <span className="text-[10px] text-gray-400 font-normal">pax</span></span>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-left">
                            <span className="text-[10px] text-gray-500 block uppercase font-mono">Energy Load</span>
                            <span className="text-base font-bold text-yellow-400">{totalEnergy} <span className="text-[10px] text-gray-400 font-normal">kW</span></span>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-left">
                            <span className="text-[10px] text-gray-500 block uppercase font-mono">Water Flow</span>
                            <span className="text-base font-bold text-blue-400">{totalWater} <span className="text-[10px] text-gray-400 font-normal">LPM</span></span>
                        </div>
                    </div>

                    {/* Floor details list */}
                    <div className="space-y-3 text-left">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Level-by-Level Breakdown</h3>

                        {floorData.map((floor, idx) => (
                            <GlassCard key={idx} hoverEffect={false} className="p-4 bg-white/5 border border-white/5">
                                <div className="flex justify-between items-center mb-3">
                                    <div>
                                        <h4 className="text-sm font-bold text-white">{floor.floor}</h4>
                                        <div className="flex items-center gap-3 text-[10px] text-gray-400 mt-0.5">
                                            <span className="flex items-center gap-0.5"><Users size={10} /> {floor.occupancy} occupants</span>
                                            <span className="flex items-center gap-0.5"><Thermometer size={10} /> {floor.temp}°C</span>
                                        </div>
                                    </div>
                                    <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] font-mono rounded">
                                        HVAC: {floor.hvac}
                                    </span>
                                </div>

                                <div className="space-y-2 text-xs">
                                    {/* Energy Progress */}
                                    <div>
                                        <div className="flex justify-between text-[10px] text-gray-400 mb-0.5 font-mono">
                                            <span>ENERGY LOAD</span>
                                            <span className="text-yellow-400 font-bold">{floor.energy} kW</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-yellow-400" style={{ width: `${Math.min(100, floor.energy)}%` }} />
                                        </div>
                                    </div>

                                    {/* Water Progress */}
                                    <div>
                                        <div className="flex justify-between text-[10px] text-gray-400 mb-0.5 font-mono">
                                            <span>WATER FLOW</span>
                                            <span className="text-blue-400 font-bold">{floor.water} LPM</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-400" style={{ width: `${Math.min(100, floor.water * 3)}%` }} />
                                        </div>
                                    </div>

                                    {/* Waste Level */}
                                    <div>
                                        <div className="flex justify-between text-[10px] text-gray-400 mb-0.5 font-mono">
                                            <span>WASTE CONTAINER BIN</span>
                                            <span className="text-green-400 font-bold">{floor.waste}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-400" style={{ width: `${floor.waste}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default BlockDetailDrawer;
