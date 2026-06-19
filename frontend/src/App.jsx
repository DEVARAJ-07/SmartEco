import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { API_BASE_URL, WS_URL } from './config';

const PageWrapper = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className="h-full w-full"
    >
        {children}
    </motion.div>
);
import HomePage from './components/HomePage';
import TelemetryPage from './components/TelemetryPage';
import ControlsPage from './components/ControlsPage';
import AnalyticsPage from './components/AnalyticsPage';
import DataUpload from './components/DataUpload';
import Logo from './components/Logo';
import { useWebSocket } from './hooks/useWebSocket';
import { Upload, RotateCcw, Server } from 'lucide-react';

function AppContent() {
    const navigate = useNavigate();
    const location = useLocation();
    const { isConnected } = useWebSocket(WS_URL);

    const handleReset = async () => {
        if (window.confirm("Are you sure you want to reset all systems and historical telemetry data?")) {
            try {
                await fetch(`${API_BASE_URL}/api/reset_graphs`, { method: 'POST' });
                // Reset active crises
                await fetch(`${API_BASE_URL}/api/simulate_crisis`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'stop_all' })
                });
                alert("Systems successfully reset.");
                window.location.reload();
            } catch (error) {
                console.error('Reset failed:', error);
            }
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#05060f] text-white overflow-hidden">
            {/* Top Navigation & Status Bar */}
            <header className="h-16 bg-[#0a0d24]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-50">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <Logo />
                </div>

                {/* Central Navigation Menu */}
                <nav className="hidden md:flex items-center gap-8 font-sans">
                    <button
                        onClick={() => navigate('/telemetry')}
                        className={`text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer pb-1 ${location.pathname === '/telemetry' ? 'text-[#c07d53] border-b-2 border-[#b87333]' : 'text-gray-400 hover:text-white'}`}
                    >
                        Telemetry & Twin
                    </button>
                    <button
                        onClick={() => navigate('/controls')}
                        className={`text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer pb-1 ${location.pathname === '/controls' ? 'text-[#c07d53] border-b-2 border-[#b87333]' : 'text-gray-400 hover:text-white'}`}
                    >
                        Actuators & Controls
                    </button>
                    <button
                        onClick={() => navigate('/analytics')}
                        className={`text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer pb-1 ${location.pathname === '/analytics' ? 'text-[#c07d53] border-b-2 border-[#b87333]' : 'text-gray-400 hover:text-white'}`}
                    >
                        AI Analytics & Logs
                    </button>
                </nav>

                <div className="flex items-center gap-4">
                    {/* Database & WS Status */}
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/5 text-xs font-mono">
                        <Server size={14} className={isConnected ? 'text-green-400' : 'text-red-400'} />
                        <span className="text-gray-400">STATUS:</span>
                        {isConnected ? (
                            <span className="text-green-400 font-bold flex items-center gap-1">
                                ONLINE <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            </span>
                        ) : (
                            <span className="text-red-400 font-bold flex items-center gap-1">
                                OFFLINE <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                            </span>
                        )}
                    </div>

                    {/* Reset Button */}
                    <button
                        onClick={handleReset}
                        title="Reset all system graphs & state"
                        className="p-2 liquid-mirror-btn hover:bg-red-500/20 hover:border-red-500/30 cursor-pointer"
                    >
                        <RotateCcw size={16} />
                    </button>

                    {/* Upload dataset button */}
                    <button
                        onClick={() => navigate('/upload')}
                        className="flex items-center gap-1.5 px-3 py-1.5 liquid-mirror-btn bg-gradient-to-r from-[#b87333]/20 to-[#8a4f3b]/20 hover:from-[#b87333]/40 hover:to-[#8a4f3b]/40 text-xs font-bold cursor-pointer"
                    >
                        <Upload size={14} />
                        Upload Data
                    </button>
                </div>
            </header>

            {/* Main Console View Area */}
            <main className="flex-1 overflow-auto p-8 md:p-10 relative">
                {/* Ambient Subtle Glow */}
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                    <div className="absolute top-[-10%] left-[30%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] right-[30%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 w-full max-w-[1600px] mx-auto h-full">
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                            <Route path="/telemetry" element={<PageWrapper><TelemetryPage /></PageWrapper>} />
                            <Route path="/controls" element={<PageWrapper><ControlsPage /></PageWrapper>} />
                            <Route path="/analytics" element={<PageWrapper><AnalyticsPage /></PageWrapper>} />
                            <Route path="/upload" element={<PageWrapper><DataUpload /></PageWrapper>} />
                        </Routes>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
