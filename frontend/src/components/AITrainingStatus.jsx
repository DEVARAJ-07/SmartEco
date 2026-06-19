import React, { useState, useEffect } from 'react';
import { Brain, Database, TrendingUp, Clock, CheckCircle } from 'lucide-react';
<<<<<<< HEAD
import { API_BASE_URL } from '../config';
=======
import { GlassCard } from './UI';
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb

const AITrainingStatus = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
<<<<<<< HEAD
        const interval = setInterval(fetchStats, 20000); // Refresh every 20s
=======
        const interval = setInterval(fetchStats, 30000); // Refresh every 30s
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
<<<<<<< HEAD
            const response = await fetch(`${API_BASE_URL}/api/ml/status`);
            const data = await response.json();
            if (data.auto_training) setStats(data.auto_training);
=======
            const response = await fetch('http://localhost:8000/api/ml/status');
            const data = await response.json();
            setStats(data.auto_training);
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch training stats:', error);
            setLoading(false);
        }
    };

    const triggerTraining = async () => {
        try {
            setLoading(true);
<<<<<<< HEAD
            await fetch(`${API_BASE_URL}/api/ml/train`, { method: 'POST' });
            setTimeout(fetchStats, 1000); // Refresh after 1s
=======
            await fetch('http://localhost:8000/api/ml/train', { method: 'POST' });
            setTimeout(fetchStats, 2000); // Refresh after 2s
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
        } catch (error) {
            console.error('Failed to trigger training:', error);
            setLoading(false);
        }
    };

<<<<<<< HEAD
=======
    if (loading || !stats) {
        return (
            <GlassCard className="animate-pulse">
                <div className="h-32 flex items-center justify-center text-gray-500">
                    <Brain className="animate-spin" size={24} />
                    <span className="ml-2">Loading AI Status...</span>
                </div>
            </GlassCard>
        );
    }

>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    const getTimeSince = (isoString) => {
        if (!isoString) return 'Never';
        const diff = Date.now() - new Date(isoString).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'Just now';
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        return `${hours}h ago`;
    };

<<<<<<< HEAD
    if (loading || !stats) {
        return (
            <div className="animate-pulse py-6 text-center text-gray-500 text-xs font-mono">
                🧠 CONNECTING TO AI ENGINE...
            </div>
        );
    }

    return (
        <div className="space-y-2 text-left">
            <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-1.5">
                    <Brain className="text-purple-400" size={16} />
                    <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wide font-mono">AI Predictive Analytics</span>
=======
    return (
        <GlassCard>
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-purple-500/10 rounded-lg">
                        <Brain className="text-purple-400" size={20} />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-sm">AI Training Status</h3>
                        <p className="text-xs text-gray-400">
                            {stats.model_source === 'auto_trained' ? 'Real Data Models' : 'Baseline Models'}
                        </p>
                    </div>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                </div>
                <button
                    onClick={triggerTraining}
                    disabled={loading}
<<<<<<< HEAD
                    className="px-2 py-0.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded text-[9px] font-bold uppercase transition-colors disabled:opacity-50"
                >
                    Train Model
                </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="flex items-center gap-1.5 p-1.5 bg-white/5 rounded border border-white/5 font-mono">
                    <Database size={12} className="text-blue-400" />
                    <div>
                        <div className="text-gray-500 text-[8px] leading-none uppercase">Data Points</div>
                        <div className="text-white font-bold leading-tight mt-0.5">{stats.data_points || 0}</div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 p-1.5 bg-white/5 rounded border border-white/5 font-mono">
                    <TrendingUp size={12} className="text-green-400" />
                    <div>
                        <div className="text-gray-500 text-[8px] leading-none uppercase">Accuracy</div>
                        <div className="text-white font-bold leading-tight mt-0.5">{stats.anomaly_score || 0}%</div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 p-1.5 bg-white/5 rounded border border-white/5 font-mono">
                    <CheckCircle size={12} className="text-yellow-400" />
                    <div>
                        <div className="text-gray-500 text-[8px] leading-none uppercase">Prediction R²</div>
                        <div className="text-white font-bold leading-tight mt-0.5">{stats.maintenance_score || 0}%</div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 p-1.5 bg-white/5 rounded border border-white/5 font-mono">
                    <Clock size={12} className="text-purple-400" />
                    <div>
                        <div className="text-gray-500 text-[8px] leading-none uppercase">Last Trained</div>
                        <div className="text-white font-bold leading-tight mt-0.5">{getTimeSince(stats.last_trained)}</div>
=======
                    className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded text-xs font-bold transition-all disabled:opacity-50"
                >
                    Train Now
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                    <Database size={14} className="text-blue-400" />
                    <div>
                        <div className="text-gray-400">Data Points</div>
                        <div className="text-white font-mono font-bold">
                            {stats.data_points || 0}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                    <TrendingUp size={14} className="text-green-400" />
                    <div>
                        <div className="text-gray-400">Accuracy</div>
                        <div className="text-white font-mono font-bold">
                            {stats.anomaly_score || 0}%
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                    <CheckCircle size={14} className="text-yellow-400" />
                    <div>
                        <div className="text-gray-400">Prediction R²</div>
                        <div className="text-white font-mono font-bold">
                            {stats.maintenance_score || 0}%
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                    <Clock size={14} className="text-purple-400" />
                    <div>
                        <div className="text-gray-400">Last Trained</div>
                        <div className="text-white font-mono font-bold">
                            {getTimeSince(stats.last_trained)}
                        </div>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                    </div>
                </div>
            </div>

            {stats.models_exist && (
<<<<<<< HEAD
                <div className="p-1.5 bg-green-500/5 border border-green-500/10 rounded text-[9px] text-green-400/80 font-mono flex items-center gap-1">
                    <CheckCircle size={10} className="text-green-500" />
                    <span>Real-time ML models operational</span>
                </div>
            )}
        </div>
=======
                <div className="mt-3 p-2 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-300 flex items-center gap-2">
                    <CheckCircle size={12} />
                    <span>Using auto-trained models from real campus data</span>
                </div>
            )}
        </GlassCard>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    );
};

export default AITrainingStatus;
