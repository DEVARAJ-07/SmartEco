import React, { useState, useEffect } from 'react';
import { Brain, Database, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { GlassCard } from './UI';

const AITrainingStatus = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 30000); // Refresh every 30s
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/ml/status');
            const data = await response.json();
            setStats(data.auto_training);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch training stats:', error);
            setLoading(false);
        }
    };

    const triggerTraining = async () => {
        try {
            setLoading(true);
            await fetch('http://localhost:8000/api/ml/train', { method: 'POST' });
            setTimeout(fetchStats, 2000); // Refresh after 2s
        } catch (error) {
            console.error('Failed to trigger training:', error);
            setLoading(false);
        }
    };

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

    const getTimeSince = (isoString) => {
        if (!isoString) return 'Never';
        const diff = Date.now() - new Date(isoString).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'Just now';
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        return `${hours}h ago`;
    };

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
                </div>
                <button
                    onClick={triggerTraining}
                    disabled={loading}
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
                    </div>
                </div>
            </div>

            {stats.models_exist && (
                <div className="mt-3 p-2 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-300 flex items-center gap-2">
                    <CheckCircle size={12} />
                    <span>Using auto-trained models from real campus data</span>
                </div>
            )}
        </GlassCard>
    );
};

export default AITrainingStatus;
