import React, { useState, useEffect } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { WS_URL } from '../config';
import { GlassCard } from './UI';
import CampusMap from './CampusMap';
import Controls from './Controls';
import AITrainingStatus from './AITrainingStatus';
import BlockDetailDrawer from './BlockDetailDrawer';
import ResourceMonitorPopup from './ResourceMonitorPopup';
import AlertPopup from './AlertPopup';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { AlertCircle, Zap, Droplets, Trash2, Gauge, TrendingUp, DollarSign, Leaf, Sparkles, Bell } from 'lucide-react';

const Dashboard = () => {
    const { data, isConnected } = useWebSocket(WS_URL);
    const [selectedMonitor, setSelectedMonitor] = useState(null);
    const [selectedBlock, setSelectedBlock] = useState(null);
    const [alertPopup, setAlertPopup] = useState({ isOpen: false, type: '', message: '', title: '' });

    // History logs for real-time charts
    const [energyHistory, setEnergyHistory] = useState([]);
    const [waterHistory, setWaterHistory] = useState([]);
    const [wasteHistory, setWasteHistory] = useState([]);
    const [overallHistory, setOverallHistory] = useState([]);
    const maxDataPoints = 30; // Show last 30 telemetry points

    // Financial monthly project data for savings graph
    const monthlySavingsData = [
        { month: 'Jan', savings: 1500, co2: 2.1 },
        { month: 'Feb', savings: 1800, co2: 2.4 },
        { month: 'Mar', savings: 2200, co2: 2.8 },
        { month: 'Apr', savings: 2100, co2: 2.7 },
        { month: 'May', savings: 3000, co2: 3.5 },
        { month: 'Jun', savings: 2600, co2: 3.1 }
    ];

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

            setEnergyHistory(prev => [...prev, { time: timestamp, value: data.telemetry.energy_kwh }].slice(-maxDataPoints));
            setWaterHistory(prev => [...prev, { time: timestamp, value: data.telemetry.water_lpm }].slice(-maxDataPoints));
            setWasteHistory(prev => [...prev, { time: timestamp, value: data.telemetry.waste_pct }].slice(-maxDataPoints));
            setOverallHistory(prev => [...prev, newPoint].slice(-60)); // Cache last 60 seconds
        }
    }, [data]);

    const { telemetry = { energy_kwh: 0, water_lpm: 0, waste_pct: 0 }, kpis = {}, alerts = [] } = data || {};

    return (
        <div className="h-full flex flex-col space-y-6">
            
            {/* 4 Quadrants Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1">
                
                {/* QUADRANT 1 (Top-Left): Campus Telemetry & Trends */}
                <GlassCard className="flex flex-col justify-between h-[450px]">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5 mb-3">
                        <div>
                            <h3 className="text-xs font-bold text-white tracking-wide uppercase font-mono">Live Telemetry & Trends</h3>
                            <p className="text-[10px] text-gray-500">1Hz telemetry analytics (10 min cache)</p>
                        </div>
                        <span className="text-[10px] text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20 font-mono">
                            FLOW ANALYSIS
                        </span>
                    </div>

                    {/* Numeric Telemetry Summary */}
                    <div className="grid grid-cols-3 gap-3 mb-3">
                        {/* Energy */}
                        <div 
                            onClick={() => setSelectedMonitor('energy')}
                            className="p-3 bg-white/5 border border-white/5 hover:border-yellow-500/20 rounded-xl cursor-pointer transition-colors duration-200"
                        >
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[9px] font-mono text-gray-500 uppercase">Power Load</span>
                                <Zap className="text-yellow-400" size={14} />
                            </div>
                            <div className="text-xl font-bold text-white font-mono">{telemetry.energy_kwh.toFixed(1)} <span className="text-[10px] text-gray-400 font-normal">kWh</span></div>
                        </div>

                        {/* Water */}
                        <div 
                            onClick={() => setSelectedMonitor('water')}
                            className="p-3 bg-white/5 border border-white/5 hover:border-blue-500/20 rounded-xl cursor-pointer transition-colors duration-200"
                        >
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[9px] font-mono text-gray-500 uppercase">Water Flow</span>
                                <Droplets className="text-blue-400" size={14} />
                            </div>
                            <div className="text-xl font-bold text-white font-mono">{telemetry.water_lpm.toFixed(1)} <span className="text-[10px] text-gray-400 font-normal">LPM</span></div>
                        </div>

                        {/* Waste */}
                        <div 
                            onClick={() => setSelectedMonitor('waste')}
                            className="p-3 bg-white/5 border border-white/5 hover:border-green-500/20 rounded-xl cursor-pointer transition-colors duration-200"
                        >
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[9px] font-mono text-gray-500 uppercase">Waste Level</span>
                                <Trash2 className="text-green-400" size={14} />
                            </div>
                            <div className="text-xl font-bold text-white font-mono">{telemetry.waste_pct.toFixed(1)} <span className="text-[10px] text-gray-400 font-normal">%</span></div>
                        </div>
                    </div>

                    {/* Integrated 10 Minute Activity Chart */}
                    <div className="flex-1 min-h-[220px] w-full bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] font-mono mb-1 text-gray-400">
                            <span>OVERALL CAMPUS ACTIVITY HISTORY</span>
                            <div className="flex gap-2">
                                <span className="text-yellow-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" /> Energy</span>
                                <span className="text-blue-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Water</span>
                                <span className="text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Waste</span>
                            </div>
                        </div>
                        <div className="w-full h-full flex-1 mt-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={overallHistory} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} />
                                    <XAxis dataKey="time" hide />
                                    <YAxis stroke="#ffffff" opacity={0.3} tick={{ fontSize: 9 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#070a16', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }}
                                        labelStyle={{ color: '#9CA3AF' }}
                                        cursor={false}
                                    />
                                    <Line type="monotone" dataKey="energy" stroke="#EAB308" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="water" stroke="#3B82F6" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="waste" stroke="#10B981" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </GlassCard>

                {/* QUADRANT 2 (Top-Right): Digital Twin Map & Block Status */}
                <GlassCard className="h-[450px]">
                    <CampusMap 
                        data={data?.digital_twin} 
                        onSelectBlock={setSelectedBlock} 
                    />
                </GlassCard>

                {/* QUADRANT 3 (Bottom-Left): Actuator Controls */}
                <GlassCard className="h-[400px]">
                    <Controls wsData={data} />
                </GlassCard>

                {/* QUADRANT 4 (Bottom-Right): AI Engine & Financial Savings Hub */}
                <GlassCard className="h-[400px] flex flex-col justify-between">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5 mb-2">
                        <div>
                            <h3 className="text-xs font-bold text-white tracking-wide uppercase font-mono">AI Diagnostics & Financial ROI</h3>
                            <p className="text-[10px] text-gray-500">ML parameters, monthly savings, & live alerts</p>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded font-mono">
                            <Gauge size={10} /> HEALTH: {kpis?.system_health_score ?? "100.0"}%
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                        {/* Left half: AI diagnostics & Financial ROI */}
                        <div className="space-y-3 flex flex-col justify-between">
                            <AITrainingStatus />
                            
                            {/* ROI Stats */}
                            <div className="space-y-2 border-t border-white/5 pt-3 text-left">
                                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">ROI Savings</span>
                                <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="p-1.5 bg-white/5 rounded border border-white/5 text-left">
                                        <span className="text-[8px] text-gray-500 block">ANNUAL INRs</span>
                                        <span className="text-xs font-bold text-green-400 font-mono">
                                            ₹{(kpis?.annual_savings_inr || 0).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="p-1.5 bg-white/5 rounded border border-white/5 text-left">
                                        <span className="text-[8px] text-gray-500 block">CO2 REDUCED</span>
                                        <span className="text-xs font-bold text-emerald-400 font-mono">
                                            {kpis?.co2_tons_avoided || 0} T
                                        </span>
                                    </div>
                                    <div className="p-1.5 bg-white/5 rounded border border-white/5 text-left">
                                        <span className="text-[8px] text-gray-500 block">H2O SAVED</span>
                                        <span className="text-xs font-bold text-blue-400 font-mono">
                                            {(kpis?.water_liters_saved || 0).toLocaleString()} L
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right half: Mini chart & Live Alert Log */}
                        <div className="flex flex-col justify-between h-full space-y-3">
                            {/* Savings mini bar chart */}
                            <div className="h-28 bg-white/5 border border-white/5 rounded-xl p-2 flex flex-col justify-between">
                                <span className="text-[9px] font-mono text-gray-400 text-left uppercase">Savings Analysis (Monthly)</span>
                                <div className="w-full h-full flex-1 mt-1">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={monthlySavingsData} margin={{ top: 2, right: 2, left: -25, bottom: 2 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} />
                                            <XAxis dataKey="month" stroke="#ffffff" opacity={0.3} tick={{ fontSize: 8 }} />
                                            <YAxis stroke="#ffffff" opacity={0.3} tick={{ fontSize: 8 }} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#070a16', border: '1px solid rgba(255,255,255,0.1)', fontSize: '8px' }}
                                                cursor={false}
                                            />
                                            <Bar dataKey="savings" fill="#10B981" radius={[2, 2, 0, 0]} opacity={0.8} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Recent Alert Log */}
                            <div className="flex-1 bg-white/5 border border-white/5 rounded-xl p-2 flex flex-col justify-between min-h-[90px]">
                                <span className="text-[9px] font-mono text-gray-400 text-left uppercase flex items-center gap-1 border-b border-white/5 pb-1">
                                    <Bell size={10} className="text-red-400 animate-pulse" /> Recent Incident Log
                                </span>
                                <div className="flex-1 overflow-y-auto max-h-[80px] scrollbar-hide space-y-1.5 mt-1.5 pr-1">
                                    {alerts.length === 0 ? (
                                        <div className="text-gray-500 italic text-[10px] p-2 text-center">All systems nominal</div>
                                    ) : (
                                        alerts.map((alert, i) => (
                                            <div key={alert.id || i} className="p-1.5 rounded bg-red-500/5 border border-red-500/10 flex justify-between items-center text-left">
                                                <span className="text-red-400 font-mono text-[9px] leading-tight font-bold">{alert.message}</span>
                                                <span className="text-[8px] text-gray-500 font-mono">{new Date(alert.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

            </div>

            {/* Slide-out detail drawer for block breakdown */}
            {selectedBlock && (
                <BlockDetailDrawer 
                    block={selectedBlock} 
                    onClose={() => setSelectedBlock(null)} 
                />
            )}

            {/* Resource Monitoring Popup */}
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

export default Dashboard;
