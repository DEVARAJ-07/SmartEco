import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import { X, Zap, Droplets, Trash2, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const ResourceMonitorPopup = ({ resource, onClose, currentValue, alerts }) => {
    const [historicalData, setHistoricalData] = useState([]);
    const [stats, setStats] = useState({ avg: 0, peak: 0, low: 0 });

    const deleteAlert = async (id) => {
        try {
            await fetch(`${API_BASE_URL}/api/alerts/${id}`, { method: 'DELETE' });
        } catch (e) { console.error(e); }
    };

    // Filter alerts for this resource
    const activeAlerts = (alerts || []).filter(a => a.resource === resource);

    useEffect(() => {
        // Generate mock historical data (last 1 hour, 10-min intervals)
        const generateHistory = () => {
            const data = [];
            const now = new Date();

            for (let i = 6; i >= 0; i--) {
                const time = new Date(now.getTime() - i * 10 * 60 * 1000);
                const timeStr = time.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                });

                let value;
                if (resource === 'energy') {
                    value = 100 + Math.random() * 50 + (i === 0 ? currentValue - 120 : 0);
                } else if (resource === 'water') {
                    value = 8 + Math.random() * 15 + (i === 0 ? currentValue - 15 : 0);
                } else {
                    value = 30 + Math.random() * 20 + (i === 0 ? currentValue - 40 : 0);
                }

                data.push({ time: timeStr, value: Math.max(0, value) });
            }

            const values = data.map(d => d.value);
            setStats({
                avg: (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1),
                peak: Math.max(...values).toFixed(1),
                low: Math.min(...values).toFixed(1)
            });

            return data;
        };

        setHistoricalData(generateHistory());
    }, [resource, currentValue]);

    const config = {
        energy: {
            icon: Zap,
            color: '#EAB308',
            bgColor: 'bg-yellow-500/10',
            borderColor: 'border-yellow-500',
            title: 'Electricity Usage',
            unit: 'W',
            description: 'Real-time power consumption monitoring'
        },
        water: {
            icon: Droplets,
            color: '#3B82F6',
            bgColor: 'bg-blue-500/10',
            borderColor: 'border-blue-500',
            title: 'Water Flow',
            unit: 'L/min',
            description: 'Water consumption and leak detection'
        },
        waste: {
            icon: Trash2,
            color: '#10B981',
            bgColor: 'bg-green-500/10',
            borderColor: 'border-green-500',
            title: 'Waste Level',
            unit: '%',
            description: 'Bin capacity and collection status'
        }
    };

    const cfg = config[resource];
    const Icon = cfg.icon;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className={`bg-gray-900 border-2 ${cfg.borderColor} rounded-2xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl scrollbar-hide`}
                style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                }}
            >
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <div className={`p-3 ${cfg.bgColor} rounded-xl`}>
                            <Icon size={28} style={{ color: cfg.color }} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">{cfg.title}</h2>
                            <p className="text-gray-400 text-sm">{cfg.description}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X className="text-gray-400" size={24} />
                    </button>
                </div>

                {/* Current Value - Large Display */}
                <div className={`${cfg.bgColor} border ${cfg.borderColor} rounded-xl p-6 mb-6`}>
                    <div className="text-center">
                        <p className="text-gray-400 text-sm mb-2">Current Reading</p>
                        <div className="flex items-baseline justify-center gap-2">
                            <span className="text-5xl font-bold text-white">
                                {currentValue.toFixed(1)}
                            </span>
                            <span className="text-2xl text-gray-400">{cfg.unit}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            <Clock size={12} className="inline mr-1" />
                            Updated: {new Date().toLocaleTimeString()}
                        </p>
                    </div>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p className="text-gray-400 text-xs mb-1">Average (1h)</p>
                        <p className="text-white text-xl font-bold">{stats.avg} {cfg.unit}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p className="text-gray-400 text-xs mb-1">Peak</p>
                        <p className="text-white text-xl font-bold">{stats.peak} {cfg.unit}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p className="text-gray-400 text-xs mb-1">Lowest</p>
                        <p className="text-white text-xl font-bold">{stats.low} {cfg.unit}</p>
                    </div>
                </div>

                {/* Resource Specific View */}
                {resource === 'waste' ? (
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Clock size={18} className="text-green-400" />
                            <h3 className="text-white font-semibold">Predictive Fill Timings</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                                <p className="text-gray-400 text-sm mb-1">Main Building Bin</p>
                                <p className="text-white font-bold text-lg">Full by 2:00 PM</p>
                                <p className="text-xs text-green-400 mt-1">Status: Filling Up</p>
                            </div>
                            <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
                                <p className="text-gray-400 text-sm mb-1">Cafeteria Bin</p>
                                <p className="text-white font-bold text-lg">Full by 4:30 PM</p>
                                <p className="text-xs text-yellow-400 mt-1">Status: Moderate Load</p>
                            </div>
                            <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20 md:col-span-2">
                                <p className="text-gray-400 text-sm mb-1">Library Bin</p>
                                <p className="text-white font-bold text-lg">80% Full (Action Needed)</p>
                                <p className="text-xs text-red-400 mt-1">Status: High Efficiency</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp size={16} className="text-gray-400" />
                            <h3 className="text-white font-semibold">Usage History (Last 1 Hour)</h3>
                        </div>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={historicalData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                <XAxis
                                    dataKey="time"
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1F2937',
                                        border: `1px solid ${cfg.color}`,
                                        borderRadius: '8px',
                                        color: '#fff'
                                    }}
                                    labelStyle={{ color: '#9CA3AF' }}
                                    cursor={false}
                                />
                                <Bar dataKey="value" fill={cfg.color} radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Active Incidents Section */}
                {activeAlerts.length > 0 && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <AlertTriangle className="text-red-500" size={18} />
                                Active Incidents
                            </h3>
                            <button
                                onClick={() => activeAlerts.forEach(a => deleteAlert(a.id))}
                                className="text-xs text-red-400 hover:text-white underline decoration-dotted transition-colors"
                            >
                                Reset All
                            </button>
                        </div>
                        <div className="space-y-2">
                            {activeAlerts.map(alert => (
                                <div key={alert.id} className="bg-black/40 p-3 rounded-lg flex justify-between items-center border border-white/5">
                                    <div>
                                        <p className="text-red-200 text-sm font-medium">{alert.message}</p>
                                        <p className="text-gray-500 text-xs">{new Date(alert.ts).toLocaleTimeString()}</p>
                                    </div>
                                    <button
                                        onClick={() => deleteAlert(alert.id)}
                                        className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 text-red-300 text-xs rounded transition-all uppercase font-bold"
                                    >
                                        Reset
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Insights */}
                <div className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <TrendingUp className="text-blue-400 mt-1" size={20} />
                        <div>
                            <h4 className="text-white font-semibold mb-1">System Insights</h4>
                            <p className="text-blue-200 text-sm">
                                {resource === 'energy' && `Energy consumption is ${currentValue > 150 ? 'above' : 'within'} normal range. ${currentValue > 150 ? 'Consider load balancing.' : 'System operating efficiently.'}`}
                                {resource === 'water' && `Water flow is ${currentValue > 20 ? 'elevated' : 'normal. Checking for potential leaks...'}`}
                                {resource === 'waste' && `Bin capacity at ${currentValue.toFixed(0)}%. ${currentValue > 85 ? 'Collection recommended soon.' : 'Collection not required yet.'}`}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ResourceMonitorPopup;
