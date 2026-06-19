import React, { useState, useEffect } from 'react';
import { Brain, Database, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { API_BASE_URL } from '../config';

const AITrainingStatus = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 20000); // Refresh every 20s
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/ml/status`);
            const data = await response.json();
            if (data.auto_training) setStats(data.auto_training);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch training stats:', error);
            setLoading(false);
        }
    };

    const triggerTraining = async () => {
        try {
            setLoading(true);
            await fetch(`${API_BASE_URL}/api/ml/train`, { method: 'POST' });
            setTimeout(fetchStats, 1000); // Refresh after 1s
        } catch (error) {
            console.error('Failed to trigger training:', error);
            setLoading(false);
        }
    };

    const getTimeSince = (isoString) => {
        if (!isoString) return 'Never';
        const diff = Date.now() - new Date(isoString).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'Just now';
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        return `${hours}h ago`;
    };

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
                </div>
                <button
                    onClick={triggerTraining}
                    disabled={loading}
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
                    </div>
                </div>
            </div>

            {stats.models_exist && (
                <div className="p-1.5 bg-green-500/5 border border-green-500/10 rounded text-[9px] text-green-400/80 font-mono flex items-center gap-1">
                    <CheckCircle size={10} className="text-green-500" />
                    <span>Real-time ML models operational</span>
                </div>
            )}
        </div>
    );
};

export default AITrainingStatus;
