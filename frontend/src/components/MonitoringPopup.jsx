import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Zap, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MonitoringPopup = ({ resource, onClose, wsData }) => {
    const [history, setHistory] = useState([]);

    React.useEffect(() => {
        if (!wsData) return;

        const newPoint = {
            time: new Date().toLocaleTimeString('en-US', { hour12: false }),
            value: wsData.telemetry?.[`${resource}_kwh`] || wsData.telemetry?.[`${resource}_lpm`] || wsData.telemetry?.[`${resource}_pct`] || 0
        };

        setHistory(prev => {
            const updated = [...prev, newPoint].slice(-60); // Keep last 60 seconds
            return updated;
        });
    }, [wsData, resource]);

    const getResourceConfig = () => {
        switch (resource) {
            case 'energy':
                return {
                    title: 'Electricity Monitor',
                    icon: Zap,
                    color: 'from-yellow-500 to-orange-500',
                    unit: 'kWh',
                    perSecondUnit: 'kW',
                    currentValue: wsData?.telemetry?.energy_kwh || 0,
                    perSecond: (wsData?.telemetry?.energy_kwh || 0) / 3600
                };
            case 'water':
                return {
                    title: 'Water Monitor',
                    icon: Activity,
                    color: 'from-blue-500 to-cyan-500',
                    unit: 'LPM',
                    perSecondUnit: 'L/s',
                    currentValue: wsData?.telemetry?.water_lpm || 0,
                    perSecond: (wsData?.telemetry?.water_lpm || 0) / 60
                };
            case 'waste':
                return {
                    title: 'Waste Monitor',
                    icon: TrendingUp,
                    color: 'from-green-500 to-emerald-500',
                    unit: '%',
                    perSecondUnit: '%/s',
                    currentValue: wsData?.telemetry?.waste_pct || 0,
                    perSecond: 0.01 // Approximate
                };
            default:
                return {};
        }
    };

    const config = getResourceConfig();
    const Icon = config.icon;
    const currentTime = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-6 max-w-2xl w-full shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-2xl bg-gradient-to-br ${config.color}`}>
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{config.title}</h2>
                                <p className="text-sm text-gray-400">Real-time Monitoring</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
                        >
                            <X className="w-6 h-6 text-gray-400" />
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/30">
                            <p className="text-xs text-gray-400 mb-1">Current</p>
                            <p className="text-2xl font-bold text-white">{config.currentValue.toFixed(2)}</p>
                            <p className="text-xs text-gray-500">{config.unit}</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/30">
                            <p className="text-xs text-gray-400 mb-1">Per Second</p>
                            <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                {config.perSecond.toFixed(3)}
                            </p>
                            <p className="text-xs text-gray-500">{config.perSecondUnit}</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/30">
                            <p className="text-xs text-gray-400 mb-1">Local Time</p>
                            <p className="text-lg font-bold text-cyan-400">{currentTime}</p>
                            <p className="text-xs text-gray-500">IST</p>
                        </div>
                    </div>

                    {/* Live Chart */}
                    <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-700/30">
                        <h3 className="text-sm font-semibold text-gray-300 mb-3">Live Chart (Last 60 seconds)</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={history}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis
                                    dataKey="time"
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 10 }}
                                    interval="preserveStartEnd"
                                />
                                <YAxis
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 10 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1F2937',
                                        border: '1px solid #374151',
                                        borderRadius: '12px'
                                    }}
                                    cursor={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="url(#colorGradient)"
                                    strokeWidth={2}
                                    dot={false}
                                    animationDuration={300}
                                />
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#8B5CF6" />
                                        <stop offset="50%" stopColor="#EC4899" />
                                        <stop offset="100%" stopColor="#06B6D4" />
                                    </linearGradient>
                                </defs>
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                        <span>Updates every second</span>
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Live
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default MonitoringPopup;
