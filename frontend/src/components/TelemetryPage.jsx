import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWebSocket } from '../hooks/useWebSocket';
import { WS_URL } from '../config';
import { GlassCard } from './UI';
import CampusMap from './CampusMap';
import ResourceMonitorPopup from './ResourceMonitorPopup';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Zap, Droplets, Trash2, Activity, ArrowLeft, Building2, Users, Thermometer, X, ChevronRight, ActivitySquare, ShieldAlert } from 'lucide-react';

const blocksMetadata = {
    'A': { id: 'A', name: 'Academic Block A', floors: 4, type: 'academic', desc: 'Main Academic Block (G+3) - Lecture halls, faculty cabins.', aqi: 42, humidity: 50, latency: '3ms', security: 'Verified' },
    'B': { id: 'B', name: 'Academic Block B', floors: 4, type: 'academic', desc: 'Engineering Dept (G+3) - Labs, workshops, seminar rooms.', aqi: 48, humidity: 52, latency: '4ms', security: 'Verified' },
    'C': { id: 'C', name: 'Science Block C', floors: 5, type: 'academic', desc: 'Science Labs (G+4) - Chemistry, biology, physics research facilities.', aqi: 55, humidity: 45, latency: '2ms', security: 'Shield active' },
    'D': { id: 'D', name: 'Research Center D', floors: 6, type: 'academic', desc: 'Research Center (G+5) - Supercomputing lab, project rooms.', aqi: 38, humidity: 48, latency: '1ms', security: 'Shield active' },
    'LIB': { id: 'LIB', name: 'Central Library', floors: 1, type: 'facility', desc: 'Central Library Archives - Study area, digital database center.', aqi: 35, humidity: 55, latency: '5ms', security: 'Verified' },
    'AUD': { id: 'AUD', name: 'Auditorium Complex', floors: 2, type: 'facility', desc: 'Main Auditorium Complex - 1500 seats capacity, AV controls.', aqi: 50, humidity: 50, latency: '6ms', security: 'Verified' },
    'CAN': { id: 'CAN', name: 'Campus Canteen', floors: 2, type: 'utility', desc: 'Food Court & Cafeteria - Multi-cuisine kitchen, dining hall.', aqi: 62, humidity: 58, latency: '8ms', security: 'Fire check OK' },
    'HOS': { id: 'HOS', name: 'Student Hostel', floors: 7, type: 'residential', desc: 'Student Housing (G+6) - 500 double occupancy student rooms.', aqi: 45, humidity: 52, latency: '5ms', security: 'Guard posted' }
};

const TelemetryPage = () => {
    const navigate = useNavigate();
    const { data } = useWebSocket(WS_URL);
    const [selectedMonitor, setSelectedMonitor] = useState(null);
    const [selectedBlock, setSelectedBlock] = useState(null);
    const [overallHistory, setOverallHistory] = useState([]);
    const [floorData, setFloorData] = useState([]);
    const maxDataPoints = 40;

    useEffect(() => {
        if (data?.telemetry) {
            const timestamp = new Date().toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });

            const newPoint = {
                time: timestamp,
                energy: data.telemetry.energy_kwh,
                water: data.telemetry.water_lpm,
                waste: data.telemetry.waste_pct
            };

            setOverallHistory(prev => [...prev, newPoint].slice(-maxDataPoints));
        }
    }, [data]);

    useEffect(() => {
        if (!selectedBlock) {
            setFloorData([]);
            return;
        }
        
        // Generate simulated floor-wise data matching the selected block
        const floors = [];
        for (let i = 0; i < selectedBlock.floors; i++) {
            let floorName = i === 0 ? 'Ground Floor' : `Floor ${i}`;
            if (selectedBlock.id === 'AUD') {
                floorName = i === 0 ? 'Auditorium Block A' : 'Auditorium Block B';
            }

            const multiplier = selectedBlock.type === 'academic' ? 1.2 : selectedBlock.type === 'residential' ? 1.5 : 0.8;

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
    }, [selectedBlock]);

    const { telemetry = { energy_kwh: 0, water_lpm: 0, waste_pct: 0 }, alerts = [] } = data || {};

    const totalEnergy = floorData.reduce((sum, f) => sum + f.energy, 0);
    const totalWater = floorData.reduce((sum, f) => sum + f.water, 0);
    const totalOccupancy = floorData.reduce((sum, f) => sum + f.occupancy, 0);

    return (
        <div className="space-y-12 text-left max-w-6xl mx-auto pb-16">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 liquid-mirror-btn text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-wide">Live Telemetry & Digital Twin</h2>
                        <p className="text-xs text-gray-400">Campus sensory metrics & active nodes mapping</p>
                    </div>
                </div>
            </div>

            {/* Segment 1: Live Sensory Dials (Horizontal Layout) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Energy usage card */}
                <GlassCard
                    onClick={() => setSelectedMonitor('energy')}
                    className="cursor-pointer border border-yellow-500/25 bg-yellow-950/5 shadow-[0_0_20px_rgba(234,179,8,0.06)] hover:border-yellow-500/40 hover:shadow-[0_0_25px_rgba(234,179,8,0.15)] transition-all duration-300 p-8 flex items-center justify-between"
                >
                    <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase font-mono tracking-wider">Electricity Usage</span>
                        <h3 className="text-3xl font-extrabold text-white font-mono mt-1">{telemetry.energy_kwh.toFixed(1)} <span className="text-xs text-gray-400 font-normal">kWh</span></h3>
                    </div>
                    <div className="p-4 bg-yellow-500/10 rounded-2xl text-yellow-400">
                        <Zap size={28} />
                    </div>
                </GlassCard>

                {/* Water flow card */}
                <GlassCard
                    onClick={() => setSelectedMonitor('water')}
                    className="cursor-pointer border border-blue-500/25 bg-blue-950/5 shadow-[0_0_20px_rgba(59,130,246,0.06)] hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] transition-all duration-300 p-8 flex items-center justify-between"
                >
                    <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase font-mono tracking-wider">Water Flow Rate</span>
                        <h3 className="text-3xl font-extrabold text-white font-mono mt-1">{telemetry.water_lpm.toFixed(1)} <span className="text-xs text-gray-400 font-normal">LPM</span></h3>
                    </div>
                    <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400">
                        <Droplets size={28} />
                    </div>
                </GlassCard>

                {/* Waste fill card */}
                <GlassCard
                    onClick={() => setSelectedMonitor('waste')}
                    className="cursor-pointer border border-green-500/25 bg-green-950/5 shadow-[0_0_20px_rgba(16,185,129,0.06)] hover:border-green-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-300 p-8 flex items-center justify-between"
                >
                    <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase font-mono tracking-wider">Waste bin capacity</span>
                        <h3 className="text-3xl font-extrabold text-white font-mono mt-1">{telemetry.waste_pct.toFixed(1)} <span className="text-xs text-gray-400 font-normal">%</span></h3>
                    </div>
                    <div className="p-4 bg-green-500/10 rounded-2xl text-green-400">
                        <Trash2 size={28} />
                    </div>
                </GlassCard>
            </div>

            {/* Segment 2: Real-time Resource Flow Chart (Full-width chart) */}
            <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 shadow-2xl">
                <div className="flex justify-between items-center text-xs font-mono border-b border-white/5 pb-3 text-gray-400">
                    <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider"><Activity size={14} className="text-purple-400 animate-pulse" /> Real-time Resource Flow Chart</span>
                    <div className="flex gap-4">
                        <span className="text-yellow-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" /> Energy</span>
                        <span className="text-blue-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Water</span>
                        <span className="text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Waste</span>
                    </div>
                </div>
                <div className="h-80 w-full mt-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={overallHistory} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                            <defs>
                                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#EAB308" stopOpacity={0.25}/>
                                    <stop offset="95%" stopColor="#EAB308" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25}/>
                                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.25}/>
                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.03} />
                            <XAxis dataKey="time" stroke="#ffffff" opacity={0.2} tick={{ fontSize: 9 }} />
                            <YAxis stroke="#ffffff" opacity={0.2} tick={{ fontSize: 9 }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#070a16', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }}
                                cursor={false}
                            />
                            <Area type="monotone" dataKey="energy" stroke="#EAB308" strokeWidth={2} fillOpacity={1} fill="url(#colorEnergy)" isAnimationActive={false} />
                            <Area type="monotone" dataKey="water" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorWater)" isAnimationActive={false} />
                            <Area type="monotone" dataKey="waste" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorWaste)" isAnimationActive={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </GlassCard>

            {/* Segment 3: Digital Twin Campus Map (Full-width map) */}
            <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 shadow-2xl">
                <CampusMap 
                    data={data?.digital_twin} 
                    onSelectBlock={setSelectedBlock} 
                />
            </GlassCard>

            {/* Segment 4: Level breakdown / Node directory details (Full-width detailed breakdown) */}
            <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 shadow-2xl min-h-[300px] flex flex-col justify-between overflow-hidden">
                {selectedBlock ? (
                    <div className="flex flex-col text-left">
                        {/* Selected Block Header */}
                        <div className="flex justify-between items-start pb-4 border-b border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20 text-purple-400">
                                    <Building2 size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white leading-tight">{selectedBlock.name}</h3>
                                    <p className="text-xs text-gray-400 mt-1">{selectedBlock.desc}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedBlock(null)}
                                className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {/* Aggregated Stats Row */}
                        <div className="grid grid-cols-3 gap-6 my-6">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-left">
                                <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Occupancy</span>
                                <span className="text-xl font-bold text-white font-mono mt-1 block">{totalOccupancy} <span className="text-xs text-gray-400 font-normal">occupants</span></span>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-left">
                                <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Energy Load</span>
                                <span className="text-xl font-bold text-yellow-400 font-mono mt-1 block">{totalEnergy} <span className="text-xs text-gray-400 font-normal">kW</span></span>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-left">
                                <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Water Flow</span>
                                <span className="text-xl font-bold text-blue-400 font-mono mt-1 block">{totalWater} <span className="text-xs text-gray-400 font-normal">LPM</span></span>
                            </div>
                        </div>

                        {/* Floor details list */}
                        <div className="space-y-4">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Level-by-Level Breakdown</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {floorData.map((floor, idx) => (
                                    <div key={idx} className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-3 shadow-lg">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h5 className="text-sm font-bold text-white">{floor.floor}</h5>
                                                <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1 font-mono">
                                                    <span className="flex items-center gap-0.5"><Users size={10} /> {floor.occupancy} pax</span>
                                                    <span className="flex items-center gap-0.5"><Thermometer size={10} /> {floor.temp}°C</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <span className="px-2.5 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] font-mono rounded font-bold">
                                                    HVAC: {floor.hvac}
                                                </span>
                                                <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-mono rounded font-bold">
                                                    AQI: {40 + idx * 3}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-[10px]">
                                            {/* Energy progress */}
                                            <div>
                                                <div className="flex justify-between text-gray-500 mb-0.5 font-mono text-[9px]">
                                                    <span>ENERGY LOAD</span>
                                                    <span className="text-yellow-400 font-bold">{floor.energy} kW</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-yellow-400" style={{ width: `${Math.min(100, floor.energy)}%` }} />
                                                </div>
                                            </div>

                                            {/* Water progress */}
                                            <div>
                                                <div className="flex justify-between text-gray-500 mb-0.5 font-mono text-[9px]">
                                                    <span>WATER FLOW</span>
                                                    <span className="text-blue-400 font-bold">{floor.water} LPM</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-400" style={{ width: `${Math.min(100, floor.water * 3)}%` }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col text-left">
                        <div className="pb-3 border-b border-white/5 mb-6">
                            <h3 className="text-xs font-bold text-white tracking-widest uppercase font-mono">
                                Campus Node Directory
                            </h3>
                            <p className="text-[10px] text-gray-500 mt-1">Select a building node on the twin map above to audit level-by-level diagnostics</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.values(blocksMetadata).map((b) => (
                                <div 
                                    key={b.id} 
                                    onClick={() => setSelectedBlock(b)} 
                                    className="p-6 bg-[#0a0d24]/80 hover:bg-[#b87333]/10 border border-white/5 hover:border-[#b87333]/40 rounded-2xl flex flex-col justify-between cursor-pointer transition-all duration-200 shadow-xl min-h-[160px]"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-[#b87333]/15 text-[#c07d53] rounded-xl border border-[#b87333]/25">
                                                <Building2 size={20} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-white leading-tight">{b.name}</h4>
                                                <p className="text-[10px] text-gray-400 mt-1">{b.desc}</p>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-mono text-[#c07d53] uppercase border border-[#b87333]/25 bg-[#b87333]/10 px-2.5 py-0.5 rounded-full font-bold">
                                            {b.floors} Floors
                                        </span>
                                    </div>
                                    
                                    <div className="grid grid-cols-4 gap-2 text-[9px] text-gray-400 border-t border-white/5 pt-3 mt-3 font-mono">
                                        <div>
                                            <span className="block text-[8px] text-gray-500 uppercase">Air Quality</span>
                                            <span className="text-green-400 font-bold">{b.aqi} AQI</span>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] text-gray-500 uppercase">Humidity</span>
                                            <span className="text-blue-400 font-bold">{b.humidity}%</span>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] text-gray-500 uppercase">Latency</span>
                                            <span className="text-purple-400 font-bold">{b.latency}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] text-gray-500 uppercase">Security</span>
                                            <span className="text-emerald-400 font-bold">{b.security}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </GlassCard>

            {/* Resource details popup */}
            {selectedMonitor && (
                <ResourceMonitorPopup
                    resource={selectedMonitor}
                    alerts={alerts}
                    currentValue={
                        selectedMonitor === 'energy' ? telemetry.energy_kwh :
                        selectedMonitor === 'water' ? telemetry.water_lpm :
                        telemetry.waste_pct
                    }
                    onClose={() => setSelectedMonitor(null)}
                />
            )}
        </div>
    );
};

export default TelemetryPage;
