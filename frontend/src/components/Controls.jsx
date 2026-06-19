import React, { useState, useEffect } from 'react';
<<<<<<< HEAD
import { API_BASE_URL } from '../config';
import { motion } from 'framer-motion';
import {
    Droplets, Lightbulb, Trash2, Wind, Thermometer,
    Settings, Cpu, HardDrive, Zap, Fan, Phone, RefreshCw
} from 'lucide-react';
import { GlassCard } from './UI';

const ActuatorCard = ({
    icon: Icon,
    name,
    device,
    type,
    state,
    themeColor,
    action = 'toggle',
    labelActive = 'ACTIVE',
    labelInactive = 'INACTIVE',
    subtextActive = 'CLICK TO TURN OFF',
    subtextInactive = 'CLICK TO TURN ON',
    handleControl
}) => {
    const isActive = state;
    const isCompress = action === 'compress';
    
    // Theme styles mapping
    const themeStyles = {
        blue: {
            activeBorder: 'border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.15)] bg-blue-950/20',
            dot: 'bg-blue-500 shadow-[0_0_8px_#3b82f6]',
            iconBg: 'bg-blue-500/10 text-blue-400',
            hover: 'hover:border-blue-500/30'
        },
        cyan: {
            activeBorder: 'border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)] bg-cyan-950/20',
            dot: 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]',
            iconBg: 'bg-cyan-500/10 text-cyan-400',
            hover: 'hover:border-cyan-500/30'
        },
        yellow: {
            activeBorder: 'border-yellow-500/40 shadow-[0_0_15px_rgba(234,179,8,0.15)] bg-yellow-950/20',
            dot: 'bg-yellow-500 shadow-[0_0_8px_#eab308]',
            iconBg: 'bg-yellow-500/10 text-yellow-400',
            hover: 'hover:border-yellow-500/30'
        },
        green: {
            activeBorder: 'border-green-500/40 shadow-[0_0_15px_rgba(16,185,129,0.15)] bg-green-950/20',
            dot: 'bg-green-500 shadow-[0_0_8px_#10b981]',
            iconBg: 'bg-green-500/10 text-green-400',
            hover: 'hover:border-green-500/30'
        },
        purple: {
            activeBorder: 'border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.15)] bg-purple-950/20',
            dot: 'bg-purple-500 shadow-[0_0_8px_#a855f7]',
            iconBg: 'bg-purple-500/10 text-purple-400',
            hover: 'hover:border-purple-500/30'
        },
        red: {
            activeBorder: 'border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.15)] bg-red-950/20',
            dot: 'bg-red-500 shadow-[0_0_8px_#ef4444]',
            iconBg: 'bg-red-500/10 text-red-400',
            hover: 'hover:border-red-500/30'
        }
    };

    const style = themeStyles[themeColor] || themeStyles.blue;

    const handleClick = () => {
        if (isCompress) {
            handleControl(device, type, 'compress');
        } else {
            handleControl(device, type, isActive ? 'off' : 'on');
        }
    };

    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleClick}
            className={`cursor-pointer h-24 p-3 rounded-xl flex flex-col justify-between transition-all duration-300 bg-white/5 border ${isActive ? style.activeBorder : 'border-white/5 ' + style.hover}`}
        >
            <div className="flex justify-between items-start">
                <div className={`p-1.5 rounded-lg ${isActive ? style.iconBg : 'bg-white/5 text-gray-500'}`}>
                    <Icon 
                        size={14} 
                        className={device === 'ventilation' && isActive ? 'animate-spin' : ''} 
                        style={device === 'ventilation' && isActive ? { animationDuration: '4s' } : {}}
                    />
                </div>
                <div className="flex items-center gap-1">
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">
                        {isActive ? labelActive : labelInactive}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? style.dot + ' animate-pulse' : 'bg-gray-600'}`} />
                </div>
            </div>
            <div>
                <h5 className="text-[11px] font-bold text-white leading-tight font-sans">{name}</h5>
                <p className="text-[8px] text-gray-400 mt-0.5 font-mono tracking-wide uppercase">
                    {isActive ? subtextActive : subtextInactive}
                </p>
            </div>
        </motion.div>
    );
};

const Controls = ({ wsData }) => {
    const [controlStates, setControlStates] = useState({
        pipe: true,
        lights_hw: true,
        dustbin: false,
        water_valve: true,
        lights_sw: true,
        ac: true,
        ventilation: true,
        heating: false
    });
    const [smsEnabled, setSmsEnabled] = useState(false);
    const [smsStatus, setSmsStatus] = useState('Checking...');
    const [smsLoading, setSmsLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [actionStatus, setActionStatus] = useState('');

    useEffect(() => {
        fetchControlStates();
        fetchSmsStatus();
    }, []);

    useEffect(() => {
        if (wsData && wsData.type === 'control_update') {
            const { device, service, state } = wsData;
            const target = device || service;
            if (target) {
                setControlStates(prev => ({ ...prev, [target]: state }));
            }
        }
    }, [wsData]);

=======
import { GlassCard } from './UI';
import Control3DPopup from './Control3DPopup';
import { API_BASE_URL } from '../config';
import {
    Droplets, Lightbulb, Trash2, Wind, Thermometer,
    Power, Settings, Cpu, Wifi, Database, HardDrive,
    Zap, Fan, Sun, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';

const Controls = () => {
    const [controlStates, setControlStates] = useState({});
    const [activePopup, setActivePopup] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchControlStates();
    }, []);

>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    const fetchControlStates = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/controls/status`);
            const data = await response.json();
<<<<<<< HEAD
            if (data.states) setControlStates(data.states);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch control states:', error);
=======
            setControlStates(data.states || {});
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch control states:', error);
            // Initialize with default states
            setControlStates({
                pipe: true,
                lights_hw: true,
                dustbin: false,
                water_valve: true,
                lights_sw: true,
                ac: true,
                ventilation: true,
                heating: false
            });
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            setLoading(false);
        }
    };

<<<<<<< HEAD
    const fetchSmsStatus = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/notifications/status`);
            const data = await response.json();
            if (data.status === 'success') {
                setSmsEnabled(data.enabled);
                setSmsStatus(data.twilio_configured ? 'Twilio Active' : 'No Config');
            } else {
                setSmsStatus('Unavailable');
            }
        } catch (e) {
            setSmsStatus('Offline');
        }
    };

    const handleControl = async (device, type, action) => {
        try {
            setActionStatus(`Updating ${device}...`);
            const response = await fetch(`${API_BASE_URL}/api/controls/${type}/${device}`, {
=======
    const handleControl = async (device, type, action) => {
        // Show popup animation
        setActivePopup({ device, type, action });

        // Send control command to backend
        try {
            await fetch(`${API_BASE_URL}/api/controls/${type}/${device}`, {
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action })
            });
<<<<<<< HEAD
            const data = await response.json();
            setControlStates(prev => ({
                ...prev,
                [device]: data.new_state !== undefined ? data.new_state : (action === 'on' || action === 'compress')
            }));
            setActionStatus('');
        } catch (error) {
            console.error('Control action failed:', error);
            setActionStatus('Failed');
            setTimeout(() => setActionStatus(''), 2000);
        }
    };

    const toggleSms = async () => {
        try {
            setSmsLoading(true);
            const targetVal = !smsEnabled;
            const response = await fetch(`${API_BASE_URL}/api/notifications/toggle?enabled=${targetVal}`, {
                method: 'POST'
            });
            const data = await response.json();
            if (data.status === 'success') {
                setSmsEnabled(data.enabled);
            }
            setSmsLoading(false);
        } catch (e) {
            console.error(e);
            setSmsLoading(false);
        }
    };

    const testSms = async () => {
        try {
            setActionStatus('Sending SMS...');
            const response = await fetch(`${API_BASE_URL}/api/notifications/test`, { method: 'POST' });
            const data = await response.json();
            if (data.status === 'success') {
                setActionStatus('SMS Sent!');
            } else {
                setActionStatus('Failed');
            }
            setTimeout(() => setActionStatus(''), 3000);
        } catch (e) {
            setActionStatus('Error');
            setTimeout(() => setActionStatus(''), 3000);
        }
    };

    const triggerCrisis = async (type) => {
        try {
            setActionStatus(`Triggering...`);
            await fetch(`${API_BASE_URL}/api/simulate_crisis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type })
            });
            setTimeout(() => setActionStatus(''), 2000);
        } catch (e) {
            console.error(e);
            setActionStatus('Failed');
            setTimeout(() => setActionStatus(''), 2000);
        }
=======

            // Update local state
            setControlStates(prev => ({
                ...prev,
                [device]: action === 'on'
            }));
        } catch (error) {
            console.error('Control action failed:', error);
        }
    };

    const ControlButton = ({ icon: Icon, label, device, type, isActive, color = 'purple', action }) => {
        const colorMap = {
            blue: {
                bg: 'from-blue-500 to-cyan-500',
                hover: 'hover:shadow-blue-500/50',
                border: 'border-blue-500/30',
                text: 'text-blue-400',
                activeBg: 'bg-blue-500/20'
            },
            yellow: {
                bg: 'from-yellow-500 to-orange-500',
                hover: 'hover:shadow-yellow-500/50',
                border: 'border-yellow-500/30',
                text: 'text-yellow-400',
                activeBg: 'bg-yellow-500/20'
            },
            green: {
                bg: 'from-green-500 to-emerald-500',
                hover: 'hover:shadow-green-500/50',
                border: 'border-green-500/30',
                text: 'text-green-400',
                activeBg: 'bg-green-500/20'
            },
            purple: {
                bg: 'from-purple-500 to-pink-500',
                hover: 'hover:shadow-purple-500/50',
                border: 'border-purple-500/30',
                text: 'text-purple-400',
                activeBg: 'bg-purple-500/20'
            },
            cyan: {
                bg: 'from-cyan-500 to-blue-500',
                hover: 'hover:shadow-cyan-500/50',
                border: 'border-cyan-500/30',
                text: 'text-cyan-400',
                activeBg: 'bg-cyan-500/20'
            },
            red: {
                bg: 'from-red-500 to-orange-500',
                hover: 'hover:shadow-red-500/50',
                border: 'border-red-500/30',
                text: 'text-red-400',
                activeBg: 'bg-red-500/20'
            }
        };

        const colors = colorMap[color];

        return (
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleControl(device, type, action || (isActive ? 'off' : 'on'))}
                className={`relative p-6 rounded-2xl border-2 ${colors.border} transition-all ${colors.hover} hover:shadow-xl group ${isActive ? colors.activeBg : 'bg-gray-800/50'
                    }`}
            >
                {/* Status Indicator */}
                <div className="absolute top-3 right-3">
                    <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`} />
                </div>

                {/* Icon */}
                <div className={`${colors.activeBg} w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                    <Icon size={32} className={colors.text} />
                </div>

                {/* Label */}
                <h3 className="text-white font-bold text-sm mb-1">{label}</h3>
                <p className="text-gray-400 text-xs">
                    {isActive ? 'Active' : 'Inactive'}
                </p>

                {/* Action Hint */}
                <div className={`mt-3 text-xs font-semibold ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    Click to {action || (isActive ? 'Turn Off' : 'Turn On')}
                </div>
            </motion.button>
        );
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    };

    if (loading) {
        return (
<<<<<<< HEAD
            <div className="flex items-center justify-center h-full min-h-[220px]">
                <div className="text-center">
                    <Settings className="animate-spin text-purple-400 mx-auto mb-2" size={24} />
                    <p className="text-gray-400 text-xs font-mono">LOADING CONTROL ROOM...</p>
=======
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <Settings className="animate-spin text-purple-400 mx-auto mb-4" size={48} />
                    <p className="text-gray-400">Loading Controls...</p>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                </div>
            </div>
        );
    }

    return (
<<<<<<< HEAD
        <div className="space-y-6 flex flex-col justify-between text-left">
            {/* Status Bar */}
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <div>
                    <h3 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Console Control Center</h3>
                    <p className="text-[10px] text-gray-500">Global actuator override panels</p>
                </div>
                {actionStatus ? (
                    <span className="text-xs text-purple-400 font-mono animate-pulse">{actionStatus}</span>
                ) : (
                    <span className="text-xs text-green-400 font-mono flex items-center gap-1.5 font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> OVERRIDES ACTIVE
                    </span>
                )}
            </div>

            {/* Quadrant Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Quadrant 1: Physical Hardware (Top Left) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[340px] flex flex-col justify-between">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono border-b border-white/5 pb-2">
                            <HardDrive size={14} className="text-blue-400" /> Physical Hardware
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-1">Manual relay control switches (Click to override)</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 my-2 flex-1 items-center">
                        {/* Water Pipe */}
                        <ActuatorCard
                            icon={Droplets}
                            name="Water Pipe"
                            device="pipe"
                            type="hardware"
                            state={controlStates.pipe}
                            themeColor="blue"
                            labelActive="FLOW ON"
                            labelInactive="SHUT OFF"
                            subtextActive="CLICK TO CLOSE PIPE"
                            subtextInactive="CLICK TO OPEN PIPE"
                            handleControl={handleControl}
                        />

                        {/* Water Valve */}
                        <ActuatorCard
                            icon={Droplets}
                            name="Water Valve"
                            device="water_valve"
                            type="hardware"
                            state={controlStates.water_valve}
                            themeColor="cyan"
                            labelActive="VALVE OPEN"
                            labelInactive="VALVE CLOSED"
                            subtextActive="CLICK TO CLOSE VALVE"
                            subtextInactive="CLICK TO OPEN VALVE"
                            handleControl={handleControl}
                        />

                        {/* Grid Lights */}
                        <ActuatorCard
                            icon={Lightbulb}
                            name="Grid Lights"
                            device="lights_hw"
                            type="hardware"
                            state={controlStates.lights_hw}
                            themeColor="yellow"
                            labelActive="POWER ON"
                            labelInactive="POWER OFF"
                            subtextActive="CLICK TO DEACTIVATE"
                            subtextInactive="CLICK TO ACTIVATE"
                            handleControl={handleControl}
                        />

                        {/* Waste Compactor */}
                        <ActuatorCard
                            icon={Trash2}
                            name="Waste Compactor"
                            device="dustbin"
                            type="hardware"
                            state={controlStates.dustbin}
                            themeColor="green"
                            action="compress"
                            labelActive="COMPRESSING"
                            labelInactive="IDLE"
                            subtextActive="RUNNING COMPRESSION..."
                            subtextInactive="RUN COMPRESSION CYCLE"
                            handleControl={handleControl}
                        />
                    </div>
                </GlassCard>

                {/* Quadrant 2: Software Automations (Top Right) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[340px] flex flex-col justify-between">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono border-b border-white/5 pb-2">
                            <Cpu size={14} className="text-purple-400" /> Software Systems
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-1">Automated environmental controls (Click to override)</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 my-2 flex-1 items-center">
                        {/* Auto Lights */}
                        <ActuatorCard
                            icon={Lightbulb}
                            name="Auto Lights"
                            device="lights_sw"
                            type="software"
                            state={controlStates.lights_sw}
                            themeColor="yellow"
                            labelActive="AUTO ON"
                            labelInactive="AUTO OFF"
                            subtextActive="CLICK TO DEACTIVATE"
                            subtextInactive="CLICK TO ACTIVATE"
                            handleControl={handleControl}
                        />

                        {/* AC */}
                        <ActuatorCard
                            icon={Wind}
                            name="HVAC AC"
                            device="ac"
                            type="software"
                            state={controlStates.ac}
                            themeColor="cyan"
                            labelActive="AC COOLING"
                            labelInactive="AC STANDBY"
                            subtextActive="CLICK TO DEACTIVATE"
                            subtextInactive="CLICK TO ACTIVATE"
                            handleControl={handleControl}
                        />

                        {/* Ventilation */}
                        <ActuatorCard
                            icon={Fan}
                            name="Ventilation"
                            device="ventilation"
                            type="software"
                            state={controlStates.ventilation}
                            themeColor="purple"
                            labelActive="FANS RUNNING"
                            labelInactive="FANS STOPPED"
                            subtextActive="CLICK TO DEACTIVATE"
                            subtextInactive="CLICK TO ACTIVATE"
                            handleControl={handleControl}
                        />

                        {/* Heating */}
                        <ActuatorCard
                            icon={Thermometer}
                            name="Heating"
                            device="heating"
                            type="software"
                            state={controlStates.heating}
                            themeColor="red"
                            labelActive="HEATING ACTIVE"
                            labelInactive="HEATING OFF"
                            subtextActive="CLICK TO DEACTIVATE"
                            subtextInactive="CLICK TO ACTIVATE"
                            handleControl={handleControl}
                        />
                    </div>
                </GlassCard>

                {/* Quadrant 3: Simulate Threat (Bottom Left) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[180px] flex flex-col justify-between">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono border-b border-white/5 pb-2">
                            Simulate Threat
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-1">Inject simulated crisis metrics into telemetry</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-3 my-2 flex-1 items-center justify-start">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => triggerCrisis('waste_overflow')}
                            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-lg"
                        >
                            Waste Spill Anomaly
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => triggerCrisis('energy_spike')}
                            className="px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-lg"
                        >
                            Energy Surge Anomaly
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => triggerCrisis('water_leak')}
                            className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-lg"
                        >
                            Water Leak Anomaly
                        </motion.button>
                    </div>
                </GlassCard>

                {/* Quadrant 4: Twilio SMS Setup (Bottom Right) */}
                <GlassCard hoverEffect={false} className="p-8 bg-[#0a0d24]/60 border border-white/5 h-[180px] flex flex-col justify-between">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono border-b border-white/5 pb-2">
                            <Phone size={14} className="text-emerald-400" /> Twilio Notifications
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-1">Configure Twilio SMS messaging settings</p>
                    </div>
                    
                    <div className="flex items-center justify-between my-2 flex-1">
                        <span className="text-xs text-gray-400 font-mono font-bold bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                            STATUS: {smsStatus}
                        </span>
                        <div className="flex gap-3">
                            <motion.button
                                whileHover={{ scale: 1.05, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={toggleSms}
                                disabled={smsLoading}
                                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase border transition-all cursor-pointer shadow-lg ${smsEnabled ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
                            >
                                {smsEnabled ? 'DISCONNECT' : 'ACTIVATE'}
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={testSms}
                                className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer shadow-lg"
                            >
                                TEST GATEWAY
                            </motion.button>
=======
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1">System Controls</h2>
                    <p className="text-gray-400">Manage hardware and software components</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-xl border border-green-500/20">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-green-400 font-semibold">ALL SYSTEMS OPERATIONAL</span>
                </div>
            </div>

            {/* Hardware Controls */}
            <GlassCard>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-500/10 rounded-xl">
                        <HardDrive className="text-blue-400" size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Hardware Controls</h3>
                        <p className="text-gray-400 text-sm">Physical device management</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <ControlButton
                        icon={Droplets}
                        label="Water Pipe"
                        device="pipe"
                        type="hardware"
                        isActive={controlStates.pipe}
                        color="blue"
                    />
                    <ControlButton
                        icon={Lightbulb}
                        label="Lighting System"
                        device="lights_hw"
                        type="hardware"
                        isActive={controlStates.lights_hw}
                        color="yellow"
                    />
                    <ControlButton
                        icon={Trash2}
                        label="Waste Compactor"
                        device="dustbin"
                        type="hardware"
                        isActive={controlStates.dustbin}
                        color="green"
                        action="compress"
                    />
                    <ControlButton
                        icon={Droplets}
                        label="Water Valve"
                        device="water_valve"
                        type="hardware"
                        isActive={controlStates.water_valve}
                        color="cyan"
                    />
                </div>
            </GlassCard>

            {/* Software Controls */}
            <GlassCard>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-500/10 rounded-xl">
                        <Cpu className="text-purple-400" size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Software Controls</h3>
                        <p className="text-gray-400 text-sm">Automated system management</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <ControlButton
                        icon={Lightbulb}
                        label="Smart Lights"
                        device="lights_sw"
                        type="software"
                        isActive={controlStates.lights_sw}
                        color="yellow"
                    />
                    <ControlButton
                        icon={Wind}
                        label="Air Conditioning"
                        device="ac"
                        type="software"
                        isActive={controlStates.ac}
                        color="cyan"
                    />
                    <ControlButton
                        icon={Fan}
                        label="Ventilation"
                        device="ventilation"
                        type="software"
                        isActive={controlStates.ventilation}
                        color="purple"
                    />
                    <ControlButton
                        icon={Thermometer}
                        label="Heating System"
                        device="heating"
                        type="software"
                        isActive={controlStates.heating}
                        color="red"
                    />
                </div>
            </GlassCard>

            {/* System Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="border-l-4 border-l-green-500">
                    <div className="flex items-center gap-3">
                        <Power className="text-green-400" size={32} />
                        <div>
                            <p className="text-gray-400 text-sm">Active Devices</p>
                            <p className="text-2xl font-bold text-white">
                                {Object.values(controlStates).filter(Boolean).length} / {Object.keys(controlStates).length}
                            </p>
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
                        </div>
                    </div>
                </GlassCard>

<<<<<<< HEAD
            </div>
=======
                <GlassCard className="border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-3">
                        <Zap className="text-blue-400" size={32} />
                        <div>
                            <p className="text-gray-400 text-sm">Power Consumption</p>
                            <p className="text-2xl font-bold text-white">
                                {(Object.values(controlStates).filter(Boolean).length * 12.5).toFixed(1)} kW
                            </p>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="border-l-4 border-l-purple-500">
                    <div className="flex items-center gap-3">
                        <Wifi className="text-purple-400" size={32} />
                        <div>
                            <p className="text-gray-400 text-sm">Network Status</p>
                            <p className="text-2xl font-bold text-green-400">Connected</p>
                        </div>
                    </div>
                </GlassCard>
            </div>

            {/* 3D Animation Popup */}
            {activePopup && (
                <Control3DPopup
                    isOpen={!!activePopup}
                    onClose={() => setActivePopup(null)}
                    controlType={activePopup.device === 'lights_hw' || activePopup.device === 'lights_sw' ? 'lights' : activePopup.device}
                    controlName={activePopup.device.replace('_', ' ').toUpperCase()}
                    action={activePopup.action}
                />
            )}
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
        </div>
    );
};

export default Controls;
