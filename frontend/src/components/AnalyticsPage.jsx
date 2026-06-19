import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWebSocket } from '../hooks/useWebSocket';
import { WS_URL } from '../config';
import AITrainingStatus from './AITrainingStatus';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ArrowLeft, Gauge, Bell, Leaf, Calendar, ShieldCheck } from 'lucide-react';
import { GlassCard } from './UI';

const AnalyticsPage = () => {
    const navigate = useNavigate();
    const { data } = useWebSocket(WS_URL);
    const [savingsHistory, setSavingsHistory] = useState([]);
    const maxHistoryPoints = 30;

    useEffect(() => {
        if (data?.kpis) {
            const timestamp = new Date().toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });

            // Get base monthly savings KPI (defaults to 350000 INR if undefined)
            const baseSavings = data.kpis.monthly_savings_inr || 350000;
            
            // Extract current telemetry values to compute live savings flow
            const energy = data.telemetry?.energy_kwh || 120;
            const water = data.telemetry?.water_lpm || 40;
            
            // Corelate savings with telemetry (less usage = higher savings)
            const energyFactor = Math.max(0.5, 1.5 - (energy / 120.0));
            const waterFactor = Math.max(0.5, 1.5 - (water / 40.0));
            const combinedFactor = (energyFactor + waterFactor) / 2.0;
            
            // Add a small natural fluctuation jitter
            const jitter = 0.98 + Math.random() * 0.04;
            const liveValue = Math.round(baseSavings * combinedFactor * jitter);

            const newPoint = {
                time: timestamp,
                savings: liveValue
            };

            setSavingsHistory(prev => [...prev, newPoint].slice(-maxHistoryPoints));
        }
    }, [data]);

    const { kpis = {}, alerts = [] } = data || {};

    return (
        <div className="space-y-10 text-left max-w-6xl mx-auto">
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
                        <h2 className="text-2xl font-bold text-white tracking-wide">AI Diagnostics & ROI Analytics</h2>
                        <p className="text-xs text-gray-400">ML forecasters details & financial return metrics</p>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full font-mono font-bold">
                    <ShieldCheck size={14} /> AI HEALTH Score: {kpis?.system_health_score ?? "100.0"}%
                </div>
            </div>

            {/* 2x2 Quadrants Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Quadrant 1: AI Predictive Analytics (Top Left) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[260px] flex flex-col justify-between">
                    <AITrainingStatus />
                </GlassCard>

                {/* Quadrant 2: Real-time Savings Flow (Top Right) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[260px] flex flex-col justify-between">
                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono border-b border-white/5 pb-2 uppercase tracking-wider">
                        <span>Real-time Savings Flow (INR/mo equiv)</span>
                        <span className="text-emerald-400 font-bold animate-pulse">● Live flow</span>
                    </div>
                    <div className="h-36 w-full mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={savingsHistory} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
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
                                <Area type="monotone" dataKey="savings" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorSavings)" isAnimationActive={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                {/* Quadrant 3: Financial ROI Stats (Bottom Left) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[340px] flex flex-col justify-between">
                    <div>
                        <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono border-b border-white/5 pb-2">Financial Return on Investment</h3>
                        <p className="text-[10px] text-gray-500 mt-1">Simulated financial and environmental return indicators</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-2 flex-1 items-center">
                        {/* Annual Savings Card */}
                        <div className="p-4 bg-green-500/5 border border-green-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] rounded-xl text-left">
                            <span className="text-[9px] text-gray-500 block uppercase font-mono tracking-wider">Annual Savings</span>
                            <span className="text-lg font-extrabold text-green-400 font-mono mt-1.5 block">
                                ₹{(kpis?.annual_savings_inr || 0).toLocaleString()}
                            </span>
                        </div>
                        {/* CO2 Avoided Card */}
                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] rounded-xl text-left">
                            <span className="text-[9px] text-gray-500 block uppercase font-mono tracking-wider">CO2 Prevented</span>
                            <span className="text-lg font-extrabold text-emerald-400 font-mono mt-1.5 block">
                                {kpis?.co2_tons_avoided || 0} Tons
                            </span>
                        </div>
                        {/* Water Conserved Card */}
                        <div className="p-4 bg-blue-500/5 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.05)] rounded-xl text-left">
                            <span className="text-[9px] text-gray-500 block uppercase font-mono tracking-wider">Water Saved</span>
                            <span className="text-lg font-extrabold text-blue-400 font-mono mt-1.5 block">
                                {(kpis?.water_liters_saved || 0).toLocaleString()} L
                            </span>
                        </div>
                    </div>

                    {/* ROI breakdown formulas */}
                    <div className="text-[11px] text-gray-400 space-y-2.5 border-t border-white/5 pt-3 leading-relaxed">
                        <p className="flex justify-between">
                            <span>Estimated payback period:</span>
                            <span className="text-white font-bold font-mono">14.2 months</span>
                        </p>
                        <p className="flex justify-between">
                            <span>Energy offset efficiency:</span>
                            <span className="text-white font-bold font-mono">~22.8% savings</span>
                        </p>
                        <p className="flex justify-between">
                            <span>CO2 offset equivalency:</span>
                            <span className="text-white font-bold font-mono">145 trees planted/yr</span>
                        </p>
                    </div>
                </GlassCard>

                {/* Quadrant 4: Incident Log (Bottom Right) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[340px] flex flex-col justify-between">
                    <div>
                        <span className="text-xs font-mono text-white text-left uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-2">
                            <Bell size={14} className="text-red-400 animate-pulse" /> Active Alert Diagnostics Log
                        </span>
                        <p className="text-[10px] text-gray-500 mt-1 font-sans">Sensory warnings triggered by rules engine & anomaly checks</p>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto max-h-[200px] scrollbar-hide space-y-2 mt-4 pr-1">
                        {alerts.length === 0 ? (
                            <div className="text-gray-500 italic text-[11px] p-6 text-center">No active anomalies detected on campus.</div>
                        ) : (
                            alerts.map((alert, i) => (
                                <div key={alert.id || i} className="p-3 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/25 transition-all duration-200 flex justify-between items-center text-left text-xs">
                                    <span className="text-red-400 font-mono leading-tight font-bold">{alert.message}</span>
                                    <span className="text-[10px] text-gray-500 font-mono ml-2 whitespace-nowrap">{new Date(alert.ts).toLocaleTimeString()}</span>
                                </div>
                            ))
                        )}
                    </div>
                </GlassCard>

            </div>
        </div>
    );
};

export default AnalyticsPage;
