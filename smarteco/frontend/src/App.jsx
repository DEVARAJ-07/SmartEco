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
        }
    };

    return (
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
