import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWebSocket } from '../hooks/useWebSocket';
import { WS_URL } from '../config';
import Controls from './Controls';
import { ArrowLeft } from 'lucide-react';
import { GlassCard } from './UI';

const ControlsPage = () => {
    const navigate = useNavigate();
    const { data } = useWebSocket(WS_URL);

    return (
        <div className="space-y-10 text-left max-w-5xl mx-auto">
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
                        <h2 className="text-2xl font-bold text-white">Actuator overrides</h2>
                        <p className="text-xs text-gray-400">Physical relay control overrides & stress simulation</p>
                    </div>
                </div>
            </div>

            {/* Controls panel card */}
            <div className="min-h-[400px]">
                <Controls wsData={data} />
            </div>
        </div>
    );
};

export default ControlsPage;
