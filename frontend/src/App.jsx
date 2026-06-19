<<<<<<< HEAD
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
=======
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from './config';
import Dashboard from './components/Dashboard';
import Financials from './components/Financials';
import CampusMap from './components/CampusMap';
import BlockDetails from './components/BlockDetails';
import DataUpload from './components/DataUpload';
import Controls from './components/Controls';
import Logo from './components/Logo';
import { LayoutDashboard, Wallet, Building2, Activity, Upload, RotateCcw, Settings } from 'lucide-react';

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative
      ${active ? 'bg-gradient-to-r from-purple-500/20 to-transparent text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}
    `}
    >
        {active && <div className="absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b from-purple-500 to-cyan-500 rounded-r-full shadow-lg shadow-purple-500/50" />}
        <Icon size={20} className={active ? 'text-purple-400' : 'group-hover:text-purple-400 transition-colors'} />
        <span className="font-medium tracking-wide">{label}</span>
    </button>
);

function AppContent() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const navigate = useNavigate();

    const handleNewData = () => {
        navigate('/upload');
    };

    const handleReset = async () => {
        try {
            await fetch(`${API_BASE_URL}/api/reset_graphs`, { method: 'POST' });
            // No reload needed - WebSocket will update the UI automatically
        } catch (error) {
            console.error('Reset failed:', error);
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
        }
    };

    return (
<<<<<<< HEAD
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
=======
        <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900/50 backdrop-blur-xl border-r border-gray-800/50 flex flex-col p-4 z-50">
                <Logo />

                <div className="space-y-2 flex-1 mt-4">
                    <NavItem
                        icon={LayoutDashboard}
                        label="Overview"
                        active={activeTab === 'dashboard'}
                        onClick={() => { setActiveTab('dashboard'); navigate('/'); }}
                    />
                    <NavItem
                        icon={Building2}
                        label="Block Details"
                        active={activeTab === 'blocks'}
                        onClick={() => { setActiveTab('blocks'); navigate('/'); }}
                    />
                    <NavItem
                        icon={Activity}
                        label="Wastage Monitor"
                        active={activeTab === 'wastage'}
                        onClick={() => { setActiveTab('wastage'); navigate('/'); }}
                    />
                    <NavItem
                        icon={Wallet}
                        label="Financial ROI"
                        active={activeTab === 'financials'}
                        onClick={() => { setActiveTab('financials'); navigate('/'); }}
                    />
                    <NavItem
                        icon={Settings}
                        label="Controls"
                        active={activeTab === 'controls'}
                        onClick={() => { setActiveTab('controls'); navigate('/'); }}
                    />
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 mb-4">
                    <button
                        onClick={handleNewData}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                    >
                        <Upload size={18} />
                        New Data
                    </button>
                </div>

                {/* Management Status */}
                <div className="p-4 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 rounded-xl border border-purple-500/20">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-green-400 font-bold">SYSTEM ONLINE</span>
                    </div>
                    <p className="text-xs text-gray-400">v3.0.0 • GCamp Live</p>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8 relative">
                {/* Background Ambient Glow */}
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                    <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    <Routes>
                        <Route path="/" element={
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.3 }}
                                    className="h-full"
                                >
                                    {activeTab === 'dashboard' && <Dashboard />}
                                    {activeTab === 'financials' && <Financials />}
                                    {activeTab === 'blocks' && <BlockDetails />}
                                    {activeTab === 'wastage' && <Dashboard view="wastage" />}
                                    {activeTab === 'controls' && <Controls />}
                                </motion.div>
                            </AnimatePresence>
                        } />
                        <Route path="/upload" element={<DataUpload />} />
                    </Routes>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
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
