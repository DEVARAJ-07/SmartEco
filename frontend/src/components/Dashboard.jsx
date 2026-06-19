<<<<<<< HEAD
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
=======
import React, { useState, useEffect, useRef } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { WS_URL, API_BASE_URL } from '../config';
import { GlassCard, MetricItem } from './UI';
import MonitoringPopup from './MonitoringPopup';
import CampusMap from './CampusMap';
import AITrainingStatus from './AITrainingStatus';
import ResourceMonitorPopup from './ResourceMonitorPopup';
import AlertPopup from './AlertPopup';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { AlertCircle, Zap, Droplets, Trash2, Gauge, RefreshCw, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = ({ view = 'overview' }) => {
    const { data, isConnected } = useWebSocket(WS_URL);
    const [resetting, setResetting] = useState(false);
    const [selectedMonitor, setSelectedMonitor] = useState(null);
    const [alertPopup, setAlertPopup] = useState({ isOpen: false, type: '', message: '', title: '' });

    const resetResource = async (resource) => {
        try {
            await fetch(`${API_BASE_URL}/api/resource/reset`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resource })
            });
        } catch (e) {
            console.error("Reset failed", e);
        }
    };

    // Real-time moving graph data
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    const [energyHistory, setEnergyHistory] = useState([]);
    const [waterHistory, setWaterHistory] = useState([]);
    const [wasteHistory, setWasteHistory] = useState([]);
    const [overallHistory, setOverallHistory] = useState([]);
<<<<<<< HEAD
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

=======
    const maxDataPoints = 30; // Show last 30 seconds

    // Update graph data in real-time
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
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
<<<<<<< HEAD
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
=======

            // Overall history (10 mins = 600 points)
            setOverallHistory(prev => [...prev, newPoint].slice(-600));
        }
    }, [data]);

    const triggerCrisis = async (type) => {
        if (type === 'stop_all') {
            setResetting(true);
            try {
                // 1. Stop all crises
                await fetch(`${API_BASE_URL}/api/simulate_crisis`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'stop_all' })
                });

                // 2. Explicitly reset waste to 0%
                await fetch(`${API_BASE_URL}/api/resource/reset`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ resource: 'waste' })
                });

                // 3. Reload page to reflect fresh state
                window.location.reload();
            } catch (e) {
                console.error("Reset failed", e);
                setResetting(false);
            }
            return;
        }

        try {
            await fetch(`${API_BASE_URL}/api/simulate_crisis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type })
            });
        } catch (e) {
            console.error(e);
        }
    };


    const { telemetry = { energy_kwh: 0, water_lpm: 0, waste_pct: 0 }, kpis = {}, alerts = [] } = data || {};


    // Wastage View
    if (view === 'wastage') {
        return (
            <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold text-white">Wastage Monitor</h2>
                    <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-green-400 font-mono">LIVE UPDATE</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <GlassCard className="h-64 flex flex-col justify-center items-center border-b-4 border-b-red-500">
                        <Trash2 size={48} className="text-red-500 mb-4" />
                        <h3 className="text-4xl font-bold text-white">{telemetry.waste_pct.toFixed(1)}%</h3>
                        <p className="text-gray-400 uppercase tracking-widest text-xs mt-2">Bin Capacity Used</p>
                    </GlassCard>

                    <div className="col-span-2 space-y-4">
                        <GlassCard>
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <AlertCircle size={18} className="text-red-500" />
                                Active Incidents
                            </h3>
                            <div className="space-y-2">
                                {alerts.filter(a => !a.message.includes('AI ANOMALY')).length === 0 ? (
                                    <div className="text-gray-500 italic p-4 text-center">No active wastage incidents.</div>
                                ) : (
                                    alerts.filter(a => !a.message.includes('AI ANOMALY')).map((alert, i) => (
                                        <div key={i} className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex justify-between items-center">
                                            <span className="text-red-400 font-medium">{alert.message}</span>
                                            <span className="text-xs text-gray-500">{new Date(alert.ts).toLocaleTimeString()}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        );
    }

    // Overview Dashboard with Real-time Moving Graphs
    return (
        <>
            <AnimatePresence mode="wait">
                <motion.div
                    key={resetting ? 'resetting' : 'normal'}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                >
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">Campus Overview</h2>
                            <p className="text-gray-400">Real-time monitoring and analytics</p>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-xl border border-green-500/20">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs text-green-400 font-semibold">LIVE</span>
                        </div>
                    </div>

                    {/* Alert Controls */}
                    <GlassCard className="flex items-center justify-between py-4">
                        <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest hidden md:block">Alert Controls</h3>
                        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                            <button
                                onClick={() => {
                                    triggerCrisis('waste_overflow');
                                    setAlertPopup({
                                        isOpen: true,
                                        type: 'waste',
                                        title: 'Waste Bin Alert',
                                        message: 'Waste bin is full! SMS Alert sent to mobile.'
                                    });
                                }}
                                className="px-3 py-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/50 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2"
                            >
                                <Trash2 size={14} /> FILL WASTE
                            </button>
                            <button
                                onClick={() => {
                                    triggerCrisis('energy_spike');
                                    setAlertPopup({
                                        isOpen: true,
                                        type: 'electricity',
                                        title: 'Electricity Alert',
                                        message: 'Energy surge detected! SMS Alert sent to mobile.'
                                    });
                                }}
                                className="px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2"
                            >
                                <Zap size={14} /> ELECTRICITY LIMITED
                            </button>
                            <button
                                onClick={() => {
                                    triggerCrisis('water_leak');
                                    setAlertPopup({
                                        isOpen: true,
                                        type: 'water',
                                        title: 'Water Leakage Alert',
                                        message: 'High water leakage detected! SMS Alert sent to mobile.'
                                    });
                                }}
                                className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 border border-blue-500/50 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2"
                            >
                                <Droplets size={14} /> WATER LEAKAGE HIGH
                            </button>
                            <div className="w-px h-6 bg-white/10 mx-2" />
                            <button onClick={() => triggerCrisis('stop_all')} disabled={resetting} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2">
                                <RefreshCw size={14} className={resetting ? 'animate-spin' : ''} />
                                {resetting ? 'RESETTING...' : 'RESET ALL'}
                            </button>
                        </div>
                    </GlassCard>

                    {/* Overall System Activity (10 Mins) */}
                    <GlassCard className="h-64">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-white font-bold flex items-center gap-2">
                                    <TrendingUp className="text-purple-400" size={20} />
                                    Overall Campus Activity
                                </h3>
                                <p className="text-xs text-gray-400 mt-1">Real-time resource flow (10 Minute History)</p>
                            </div>
                            <div className="flex gap-4 text-[10px] font-mono">
                                <span className="flex items-center gap-1 text-yellow-400"><div className="w-2 h-2 rounded-full bg-yellow-500" /> Energy</span>
                                <span className="flex items-center gap-1 text-blue-400"><div className="w-2 h-2 rounded-full bg-blue-500" /> Water</span>
                                <span className="flex items-center gap-1 text-green-400"><div className="w-2 h-2 rounded-full bg-green-500" /> Waste</span>
                            </div>
                        </div>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={overallHistory}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                                    <XAxis dataKey="time" hide />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', fontSize: '12px' }}
                                        labelStyle={{ color: '#9CA3AF' }}
                                        itemStyle={{ padding: 0 }}
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                                        cursor={false}
                                    />
                                    <Line type="monotone" dataKey="energy" stroke="#EAB308" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="water" stroke="#3B82F6" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="waste" stroke="#10B981" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
<<<<<<< HEAD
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

=======
                    </GlassCard>

                    {/* Real-time Moving Graphs */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Energy Graph */}
                        <GlassCard
                            className="cursor-pointer hover:border-yellow-500/50 transition-all hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20"
                            onClick={() => setSelectedMonitor('energy')}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Electricity</p>
                                    <h3 className="text-3xl font-bold text-white">{telemetry.energy_kwh.toFixed(1)}</h3>
                                    <p className="text-yellow-400 text-sm">kWh</p>
                                </div>
                                <div className="p-3 bg-yellow-500/10 rounded-xl">
                                    <Zap className="text-yellow-500" size={24} />
                                </div>
                            </div>
                            <div className="h-24">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={energyHistory}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                        <XAxis
                                            dataKey="time"
                                            hide
                                        />
                                        <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#EAB308"
                                            strokeWidth={2}
                                            dot={false}
                                            isAnimationActive={true}
                                            animationDuration={300}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedMonitor('energy');
                                }}
                                className="mt-3 flex items-center gap-2 text-xs text-gray-400 hover:text-yellow-400 transition-colors group w-full"
                            >
                                <TrendingUp size={12} className="text-green-400 group-hover:text-yellow-400" />
                                <span className="underline decoration-dotted">Click for real-time monitoring</span>
                            </button>
                        </GlassCard>

                        {/* Water Graph */}
                        <GlassCard
                            className="cursor-pointer hover:border-blue-500/50 transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
                            onClick={() => setSelectedMonitor('water')}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Water Flow</p>
                                    <h3 className="text-3xl font-bold text-white">{telemetry.water_lpm.toFixed(1)}</h3>
                                    <p className="text-blue-400 text-sm">LPM</p>
                                </div>
                                <div className="p-3 bg-blue-500/10 rounded-xl">
                                    <Droplets className="text-blue-500" size={24} />
                                </div>
                            </div>
                            <div className="h-24">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={waterHistory}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                        <XAxis dataKey="time" hide />
                                        <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#3B82F6"
                                            strokeWidth={2}
                                            dot={false}
                                            isAnimationActive={true}
                                            animationDuration={300}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedMonitor('water');
                                }}
                                className="mt-3 flex items-center gap-2 text-xs text-gray-400 hover:text-blue-400 transition-colors group w-full"
                            >
                                <TrendingUp size={12} className="text-green-400 group-hover:text-blue-400" />
                                <span className="underline decoration-dotted">Click for real-time monitoring</span>
                            </button>
                        </GlassCard>

                        {/* Waste Graph */}
                        <GlassCard
                            className="cursor-pointer hover:border-green-500/50 transition-all hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
                            onClick={() => setSelectedMonitor('waste')}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Waste Level</p>
                                    <h3 className="text-3xl font-bold text-white">{telemetry.waste_pct.toFixed(1)}</h3>
                                    <p className="text-green-400 text-sm">%</p>
                                </div>
                                <div className="p-3 bg-green-500/10 rounded-xl">
                                    <Trash2 className="text-green-500" size={24} />
                                </div>
                            </div>
                            <div className="h-24">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={wasteHistory}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                        <XAxis dataKey="time" hide />
                                        <YAxis hide domain={[0, 100]} />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#10B981"
                                            strokeWidth={2}
                                            dot={false}
                                            isAnimationActive={true}
                                            animationDuration={300}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedMonitor('waste');
                                }}
                                className="mt-3 flex items-center gap-2 text-xs text-gray-400 hover:text-green-400 transition-colors group w-full"
                            >
                                <TrendingUp size={12} className="text-green-400 group-hover:text-green-300" />
                                <span className="underline decoration-dotted">Click for real-time monitoring</span>
                            </button>
                        </GlassCard>
                    </div>

                    {/* System Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <GlassCard>
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <Gauge size={18} className="text-purple-400" />
                                System Performance
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">Uptime</span>
                                    <span className="text-white font-semibold">99.9%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">Active Sensors</span>
                                    <span className="text-white font-semibold">1,240</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">AI Health Score</span>
                                    <span className={(kpis?.system_health_score ?? 100) > 85 ? "text-green-400 font-semibold" : "text-red-400 font-bold animate-pulse"}>
                                        {kpis?.system_health_score ?? "100.0"}%
                                    </span>
                                </div>
                            </div>
                        </GlassCard>

                        <AITrainingStatus />

                        <GlassCard>
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <AlertCircle size={18} className="text-cyan-400" />
                                Recent Alerts
                            </h3>
                            <div className="space-y-2">
                                {alerts.filter(alert => !alert.message.includes('AI')).length === 0 ? (
                                    <div className="text-gray-500 italic p-4 text-center text-sm">All systems normal</div>
                                ) : (
                                    alerts.filter(alert => !alert.message.includes('AI')).slice(0, 3).map((alert, i) => (
                                        <div key={alert.id || i} className="p-2 rounded-lg border bg-orange-500/10 border-orange-500/20">
                                            <p className="text-orange-400 font-medium text-sm">{alert.message}</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                <span className="font-semibold text-gray-600">Time:</span> {new Date(alert.ts).toLocaleTimeString()}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </GlassCard>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Resource Monitoring Popup */}
            <AnimatePresence>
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
            </AnimatePresence>

            {/* Alert Popup */}
            <AlertPopup
                isOpen={alertPopup.isOpen}
                type={alertPopup.type}
                title={alertPopup.title}
                message={alertPopup.message}
                onClose={() => setAlertPopup({ isOpen: false, type: '', message: '', title: '' })}
            />
        </>
    );
};


>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
export default Dashboard;
