import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Droplets, Trash2, Brain, Activity, Settings, BarChart3, ArrowRight } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';
import { GlassCard } from './UI';
import Logo from './Logo';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-12 pb-16 text-left max-w-6xl mx-auto">
            {/* Hero / About Section */}
            <section className="text-center py-6 relative">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex justify-center items-center mb-8">
                        <Logo size="lg" />
                    </div>
                    <p className="max-w-3xl mx-auto text-gray-400 text-base leading-loose font-sans mt-4">
                        An autonomous IoT orchestration system. SmartEco monitors live electricity loads, water flow rates, and waste bin levels, utilizing real-time AI modeling and threshold rules to automatically override grid actuators and dispatch warning notifications.
                    </p>
                </motion.div>
            </section>

            {/* Architecture Section */}
            <section className="space-y-6 pt-4 max-w-5xl mx-auto">
                <div className="text-center">
                    <h2 className="text-xl font-bold uppercase tracking-widest text-[#c07d53] font-mono">System Topology Map</h2>
                    <p className="text-xs text-gray-500 mt-1">Real-time information flow and system layout</p>
                </div>
                <div className="p-8 bg-[#0a0d24]/40 border border-white/5 rounded-3xl shadow-2xl backdrop-blur-md">
                    <ArchitectureDiagram />
                </div>
            </section>
        </div>
    );
};

export default HomePage;

