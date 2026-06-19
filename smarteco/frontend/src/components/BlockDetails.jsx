import React, { useState, useEffect } from 'react';
import { Building2, Layers, Zap, Droplets, Trash2, ArrowLeft, Users, Utensils, BookOpen, Presentation, ChevronRight, AlertTriangle, X, Wind, Thermometer } from 'lucide-react';
import { GlassCard } from './UI';
import { motion, AnimatePresence } from 'framer-motion';

const BlockDetails = () => {
    const [selectedBlock, setSelectedBlock] = useState(null);
    const [floorData, setFloorData] = useState({});

    // Definition of campus blocks and their properties
    const blocks = [
        { id: 'A', name: 'Block A', floors: 4, type: 'academic', icon: Building2, desc: 'Main Academic Block (G+3)' },
        { id: 'B', name: 'Block B', floors: 4, type: 'academic', icon: Building2, desc: 'Engineering Dept (G+3)' },
        { id: 'C', name: 'Block C', floors: 5, type: 'academic', icon: Building2, desc: 'Science Labs (G+4)' },
        { id: 'D', name: 'Block D', floors: 6, type: 'academic', icon: Building2, desc: 'Research Center (G+5)' },
        // Library has 1 floor only
        { id: 'LIB', name: 'Library', floors: 1, type: 'facility', icon: BookOpen, desc: 'Central Library' },
        // Auditorium has 2 "blocks", not floors
        { id: 'AUD', name: 'Auditorium', floors: 2, subType: 'blocks', type: 'facility', icon: Presentation, desc: 'Main Auditorium Complex' },
        { id: 'CAN', name: 'Canteen', floors: 2, type: 'utility', icon: Utensils, desc: 'Food Court' },
        { id: 'HOS', name: 'Hostel', floors: 7, type: 'residential', icon: Users, desc: 'Student Housing (G+6)' },
    ];

    // Generate accurate simulated floor data
    useEffect(() => {
        const generateData = () => {
            const data = {};
            blocks.forEach(block => {
                const floors = [];
                for (let i = 0; i < block.floors; i++) {
                    let floorName;
                    if (block.id === 'AUD') {
                        // Auditorium specific naming: Block A, Block B
                        floorName = i === 0 ? 'Auditorium Block A' : 'Auditorium Block B';
                    } else {
                        floorName = i === 0 ? 'Ground Floor' : `Floor ${i}`;
                    }

                    // Base utilization
                    const multiplier = block.type === 'academic' ? 1.2 : block.type === 'residential' ? 1.5 : 0.8;

                    floors.push({
                        floor: floorName,
                        energy: Math.floor(Math.random() * 50 * multiplier) + 20,
                        water: Math.floor(Math.random() * 20 * multiplier) + 5,
                        waste: Math.floor(Math.random() * 30 * multiplier) + 10,
                        temp: (20 + Math.random() * 5).toFixed(1),
                        hvac: Math.random() > 0.3 ? 'ON' : 'ECO',
                        // Separate wastage types for Hostel
                        wasteDetail: block.id === 'HOS' ? {
                            organic: Math.floor(Math.random() * 40),
                            plastic: Math.floor(Math.random() * 20),
                            paper: Math.floor(Math.random() * 15),
                            metal: Math.floor(Math.random() * 5)
                        } : null,
                        occupancy: Math.floor(Math.random() * 40) + 10
                    });
                }
                data[block.id] = floors;
            });
            setFloorData(data);
        };

        generateData();
        // Update every 30 seconds as requested
        const interval = setInterval(generateData, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Building2 className="text-purple-400" />
                        Campus Block Details
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">Real-time floor-wise monitoring and utilization stats</p>
                </div>
            </div>

            {/* BLOCK OVERVIEW GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {blocks.map((block) => (
                    <GlassCard
                        key={block.id}
                        className="cursor-pointer group hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all active:scale-95 text-left"
                        onClick={() => setSelectedBlock(block)}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-purple-500/10 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                                <block.icon size={28} className="text-purple-400" />
                            </div>
                            <div className="px-2 py-1 bg-white/5 rounded border border-white/10 text-[10px] text-gray-400 uppercase tracking-wider">
                                {block.id === 'AUD' ? '2 Blocks' : `${block.floors} Levels`}
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">{block.name}</h3>
                        <p className="text-sm text-gray-400 mb-6">{block.desc}</p>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs pb-1 border-b border-white/5">
                                <span className="text-gray-500">Live Load</span>
                                <span className="text-yellow-400 font-mono">{(Math.random() * 20 + 10).toFixed(1)} kW</span>
                            </div>
                        </div>

                        <button
                            className="mt-4 w-full py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBlock(block);
                            }}
                        >
                            View Details <ChevronRight size={14} />
                        </button>
                    </GlassCard>
                ))}
            </div>

            {/* DETAILED RIGHT SIDEBAR (80% Width) */}
            <AnimatePresence>
                {selectedBlock && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex justify-end"
                        onClick={() => setSelectedBlock(null)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#0A0A0A] border-l border-white/10 w-[80vw] h-full overflow-hidden flex flex-col shadow-2xl relative"
                        >
                            {/* Popup Header */}
                            <div className="p-8 border-b border-white/10 flex justify-between items-start bg-gradient-to-r from-purple-900/10 to-transparent">
                                <div className="flex items-center gap-6">
                                    <div className="p-4 bg-purple-500/20 rounded-2xl">
                                        <selectedBlock.icon size={48} className="text-purple-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-4xl font-bold text-white mb-2">{selectedBlock.name}</h2>
                                        <p className="text-gray-400 text-lg">{selectedBlock.desc}</p>
                                        <div className="flex gap-4 mt-4">
                                            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-full border border-green-500/20 flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> SYSTEM OPTIMAL
                                            </span>
                                            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-full border border-blue-500/20">
                                                {selectedBlock.floors} {selectedBlock.id === 'AUD' ? 'BLOCKS' : 'FLOORS'} MONITORING
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedBlock(null)}
                                    className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Popup Body - Scrollable Content */}
                            <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                                {/* Aggregated Stats Row */}
                                <div className="grid grid-cols-4 gap-6 mb-8">
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-gray-500 text-sm mb-1">Avg Occupancy</p>
                                        <h3 className="text-3xl font-bold text-white flex items-end gap-2">
                                            {floorData[selectedBlock.id]?.reduce((a, b) => a + b.occupancy, 0)} <span className="text-sm text-gray-500 mb-1">people</span>
                                        </h3>
                                    </div>
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-gray-500 text-sm mb-1">Total Energy Load</p>
                                        <h3 className="text-3xl font-bold text-yellow-400 flex items-end gap-2">
                                            {floorData[selectedBlock.id]?.reduce((a, b) => a + b.energy, 0)} <span className="text-sm text-yellow-500/50 mb-1">kW</span>
                                        </h3>
                                    </div>
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-gray-500 text-sm mb-1">Water Flow Rate</p>
                                        <h3 className="text-3xl font-bold text-blue-400 flex items-end gap-2">
                                            {floorData[selectedBlock.id]?.reduce((a, b) => a + b.water, 0)} <span className="text-sm text-blue-500/50 mb-1">L/min</span>
                                        </h3>
                                    </div>
                                    <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-gray-500 text-sm mb-1">Avg Efficiency</p>
                                        <h3 className="text-3xl font-bold text-green-400 flex items-end gap-2">
                                            94.2 <span className="text-sm text-green-500/50 mb-1">%</span>
                                        </h3>
                                    </div>
                                </div>

                                {/* Floor Details List */}
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-white mb-4 border-l-4 border-purple-500 pl-4">{selectedBlock.id === 'AUD' ? 'Block' : 'Floor'} Breakdown</h3>

                                    {floorData[selectedBlock.id]?.map((floor, idx) => (
                                        <GlassCard key={idx} className="group hover:border-purple-500/30 transition-all p-6">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                                {/* Floor Name & Main Info */}
                                                <div className="flex items-center gap-4 min-w-[250px]">
                                                    <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-xl border border-purple-500/20">
                                                        {selectedBlock.id === 'AUD' ? (idx === 0 ? 'A' : 'B') : (floor.floor === 'Ground Floor' ? 'G' : idx)}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-white">{floor.floor}</h3>
                                                        <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                                                            <span className="flex items-center gap-1"><Users size={14} /> {floor.occupancy} occupants</span>
                                                            <span className="flex items-center gap-1"><Thermometer size={14} /> {floor.temp}°C</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Detailed Metrics */}
                                                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-8">
                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Zap size={12} /> ENERGY</p>
                                                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden mb-1">
                                                            <motion.div
                                                                className="h-full bg-yellow-400"
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${Math.min(100, floor.energy)}%` }}
                                                            />
                                                        </div>
                                                        <div className="flex justify-between text-xs">
                                                            <span className="text-yellow-400 font-bold">{floor.energy} kW</span>
                                                            <span className="text-gray-600">HVAC: {floor.hvac}</span>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Droplets size={12} /> WATER</p>
                                                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden mb-1">
                                                            <motion.div
                                                                className="h-full bg-blue-400"
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${Math.min(100, floor.water * 3)}%` }}
                                                            />
                                                        </div>
                                                        <span className="text-blue-400 text-xs font-bold">{floor.water} L/min</span>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Trash2 size={12} /> WASTE</p>
                                                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden mb-1">
                                                            <motion.div
                                                                className="h-full bg-green-400"
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${Math.min(100, floor.waste)}%` }}
                                                            />
                                                        </div>
                                                        <span className="text-green-400 text-xs font-bold">{floor.waste}% Full</span>
                                                    </div>

                                                    {/* Hostel Specific Waste Breakdown - Compact View */}
                                                    {floor.wasteDetail && (
                                                        <div className="bg-white/5 rounded-lg p-2 text-[10px] space-y-1">
                                                            <div className="flex justify-between"><span className="text-green-400">Organic</span> <span>{floor.wasteDetail.organic}%</span></div>
                                                            <div className="flex justify-between"><span className="text-blue-400">Plastic</span> <span>{floor.wasteDetail.plastic}%</span></div>
                                                            <div className="flex justify-between"><span className="text-gray-400">Paper/Mt</span> <span>{floor.wasteDetail.paper + floor.wasteDetail.metal}%</span></div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </GlassCard>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BlockDetails;
