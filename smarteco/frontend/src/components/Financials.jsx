import React, { useState } from 'react';
import { GlassCard } from './UI';
import { useWebSocket } from '../hooks/useWebSocket';
import { Download, TrendingUp, Leaf, Droplets, Calendar, PieChart, Zap, ArrowRight, X } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart as RePie, Pie, Cell, LineChart, Line } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../config';

const Financials = () => {
    const { data } = useWebSocket(`${API_BASE_URL.replace('http', 'ws')}/ws`);
    const [groupBy, setGroupBy] = useState('monthly'); // daily, monthly, annual
    const [showDetails, setShowDetails] = useState(false);

    // -- Mock Data for Graphs --
    const graphData = {
        daily: [
            { n: 'Mon', v: 450, savings: 50 }, { n: 'Tue', v: 230, savings: 20 }, { n: 'Wed', v: 560, savings: 80 },
            { n: 'Thu', v: 410, savings: 45 }, { n: 'Fri', v: 600, savings: 120 }, { n: 'Sat', v: 180, savings: 10 }, { n: 'Sun', v: 150, savings: 15 }
        ],
        monthly: [
            { n: 'Jan', v: 12000, savings: 1500 }, { n: 'Feb', v: 11500, savings: 1800 }, { n: 'Mar', v: 13000, savings: 2200 },
            { n: 'Apr', v: 12800, savings: 2100 }, { n: 'May', v: 14500, savings: 3000 }, { n: 'Jun', v: 13900, savings: 2600 }
        ],
        annual: [
            { n: '2023', v: 150000, savings: 20000 }, { n: '2024', v: 142000, savings: 28000 }, { n: '2025 (Proj)', v: 130000, savings: 40000 }
        ]
    };

    const currentData = graphData[groupBy];

    // -- PDF Export Logic --
    const handleExport = () => {
        const printContent = `
            <html>
                <head>
                    <title>SmartEco Financial & ROI Report</title>
                    <style>
                        body { font-family: sans-serif; padding: 40px; }
                        h1 { color: #2E7D32; border-bottom: 2px solid #2E7D32; padding-bottom: 10px; }
                        h2 { margin-top: 30px; color: #333; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                        th { background-color: #f2f2f2; }
                        .summary { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-bottom: 30px; }
                        .card { padding: 20px; background: #f9f9f9; border: 1px solid #ddd; border-radius: 8px; }
                        .footer { margin-top: 50px; font-size: 12px; color: #666; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
                    </style>
                </head>
                <body>
                    <h1>SmartEco Campus ROI Report</h1>
                    <p>Generated on: ${new Date().toLocaleString()}</p>
                    
                    <div class="summary">
                        <div class="card">
                            <h3>Total Savings</h3>
                            <h1>₹${(data?.kpis?.annual_savings_inr || 0).toLocaleString()}</h1>
                        </div>
                        <div class="card">
                            <h3>CO2 Reduced</h3>
                            <h1>${data?.kpis?.co2_tons_avoided || 0} Tons</h1>
                        </div>
                        <div class="card">
                            <h3>Water Saved</h3>
                            <h1>${data?.kpis?.water_liters_saved || 0} Liters</h1>
                        </div>
                    </div>

                    <h2>Detailed Usage Analysis (${groupBy.toUpperCase()})</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Period</th>
                                <th>Consumption (Units)</th>
                                <th>Savings Achieved</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${currentData.map(d => `
                                <tr>
                                    <td>${d.n}</td>
                                    <td>${d.v}</td>
                                    <td>${d.savings}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>

                    <h2>Recommendations</h2>
                    <ul>
                        <li>Optimize HVAC schedules during low-occupancy periods (Weekends).</li>
                        <li>Check for water leaks in Hostel Block A (freq: Monthly).</li>
                        <li>Increase recycling sorting efficiency to boost ROI.</li>
                    </ul>

                    <div class="footer">
                        SmartEco System | AI-Powered Sustainability Monitoring
                    </div>
                    <script>window.onload = () => window.print();</script>
                </body>
            </html>
        `;

        const win = window.open('', '_blank');
        win.document.write(printContent);
        win.document.close();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Financial & ROI Overview</h2>
                    <p className="text-white/40">Financial Impact and Sustainability Metrics</p>
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl transition-all font-bold shadow-lg shadow-green-500/20"
                >
                    <Download size={18} />
                    Export PDF Report
                </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    {
                        label: 'Total Annual Savings',
                        val: `₹${(data?.kpis?.annual_savings_inr || 0).toLocaleString()}`,
                        icon: TrendingUp,
                        color: 'text-green-400',
                        border: 'border-green-500',
                        percentage: '+18.5%'
                    },
                    {
                        label: 'CO2 Avoided',
                        val: `${data?.kpis?.co2_tons_avoided || 0} Tons`,
                        icon: Leaf,
                        color: 'text-emerald-400',
                        border: 'border-emerald-500',
                        percentage: '+22.3%'
                    },
                    {
                        label: 'Water Conserved',
                        val: `${(data?.kpis?.water_liters_saved || 0).toLocaleString()} L`,
                        icon: Droplets,
                        color: 'text-blue-400',
                        border: 'border-blue-500',
                        percentage: '+15.7%'
                    }
                ].map((item, i) => (
                    <GlassCard key={i} className={`border-l-4 ${item.border} relative overflow-hidden`} >
                        <div className="flex justify-between items-start z-10 relative">
                            <div className={`p-3 bg-white/5 rounded-lg ${item.color}`}>
                                <item.icon size={24} />
                            </div>
                            <span className="px-3 py-1 bg-green-500/20 rounded-lg text-sm text-green-300 font-bold border border-green-500/30">
                                {item.percentage}
                            </span>
                        </div>
                        <div className="mt-4 z-10 relative">
                            <h3 className="text-white/40 text-sm uppercase">{item.label}</h3>
                            <p className="text-3xl font-bold text-white mt-1">{item.val}</p>
                        </div>

                        {/* View Details Button */}
                        <button
                            onClick={() => setShowDetails(true)}
                            className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white text-sm font-medium transition-all flex items-center justify-center gap-2"
                        >
                            View Details <ArrowRight size={16} />
                        </button>
                    </GlassCard>
                ))}
            </div>

            {/* Main Graph Card - ENHANCED WITH COMBINED VISUALIZATIONS */}
            <GlassCard className="min-h-[700px] flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-white font-bold text-xl flex items-center gap-2">
                            <TrendingUp size={20} className="text-yellow-400" />
                            ROI & Resource Analysis
                        </h3>
                        <p className="text-gray-400 text-sm mt-1">
                            {groupBy === 'daily' && 'Weekly consumption and savings pattern'}
                            {groupBy === 'monthly' && '6-month consumption trends and efficiency'}
                            {groupBy === 'annual' && '3-year ROI projection and achievements'}
                        </p>
                    </div>

                    {/* Sort Options */}
                    <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                        {['daily', 'monthly', 'annual'].map(mode => (
                            <button
                                key={mode}
                                onClick={() => setGroupBy(mode)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${groupBy === mode
                                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Combined Bar + Area Chart */}
                <div className="w-full h-[500px] bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-xl p-6 border border-white/5">
                    <ResponsiveContainer width="100%" height={500}>
                        <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                            <defs>
                                <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.3} />
                                </linearGradient>
                                <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.3} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                            <XAxis
                                dataKey="n"
                                stroke="#D1D5DB"
                                style={{ fontSize: '14px', fontWeight: '600' }}
                                tick={{ fill: '#D1D5DB' }}
                                tickLine={{ stroke: '#4B5563' }}
                            />
                            <YAxis
                                stroke="#D1D5DB"
                                style={{ fontSize: '14px', fontWeight: '600' }}
                                tick={{ fill: '#D1D5DB' }}
                                tickLine={{ stroke: '#4B5563' }}
                                label={{ value: 'Energy (kWh)', angle: -90, position: 'insideLeft', fill: '#9CA3AF', fontSize: 12 }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1F2937',
                                    border: '1px solid #4B5563',
                                    borderRadius: '12px',
                                    fontSize: '14px',
                                    padding: '16px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                                }}
                                labelStyle={{ color: '#F3F4F6', fontWeight: 'bold', marginBottom: '10px', fontSize: '15px' }}
                                cursor={false}
                            />
                            <Legend
                                wrapperStyle={{ paddingTop: '25px', fontSize: '15px', fontWeight: '600' }}
                                iconType="rect"
                                iconSize={18}
                            />
                            <Bar
                                dataKey="v"
                                name={groupBy === 'daily' ? 'Daily Consumption (kWh)' : groupBy === 'monthly' ? 'Monthly Consumption (kWh)' : 'Annual Consumption (kWh)'}
                                fill="url(#consumptionGradient)"
                                radius={[8, 8, 0, 0]}
                                animationDuration={1500}
                                isAnimationActive={true}
                            />
                            <Bar
                                dataKey="savings"
                                name={groupBy === 'daily' ? 'Daily Savings (kWh)' : groupBy === 'monthly' ? 'Monthly Savings (kWh)' : 'Annual Savings (kWh)'}
                                fill="url(#savingsGradient)"
                                radius={[8, 8, 0, 0]}
                                animationDuration={1500}
                                isAnimationActive={true}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Quick Stats Below Graph */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 p-4 rounded-lg border border-orange-500/30">
                        <p className="text-orange-400 text-xs uppercase font-semibold mb-1">Total Consumption</p>
                        <p className="text-white text-2xl font-bold">
                            {currentData.reduce((sum, item) => sum + item.v, 0).toLocaleString()} kWh
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-4 rounded-lg border border-green-500/30">
                        <p className="text-green-400 text-xs uppercase font-semibold mb-1">Total Savings</p>
                        <p className="text-white text-2xl font-bold">
                            {currentData.reduce((sum, item) => sum + item.savings, 0).toLocaleString()} kWh
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4 rounded-lg border border-blue-500/30">
                        <p className="text-blue-400 text-xs uppercase font-semibold mb-1">Efficiency Rate</p>
                        <p className="text-white text-2xl font-bold">
                            {((currentData.reduce((sum, item) => sum + item.savings, 0) / currentData.reduce((sum, item) => sum + item.v, 0)) * 100).toFixed(1)}%
                        </p>
                    </div>
                </div>
            </GlassCard>

            {/* ADDITIONAL GRAPH VISUALIZATIONS - Area Chart & Pie Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Area Chart - Efficiency Trend */}
                <GlassCard className="min-h-[400px]">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2 mb-4">
                        <TrendingUp size={20} className="text-cyan-400" />
                        Efficiency Trend Analysis
                    </h3>
                    <p className="text-gray-400 text-sm mb-6">
                        Savings rate comparison over time
                    </p>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={currentData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.1} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                                <XAxis
                                    dataKey="n"
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                    tick={{ fill: '#9CA3AF' }}
                                />
                                <YAxis
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                    tick={{ fill: '#9CA3AF' }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="savings"
                                    stroke="#06B6D4"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#areaGradient)"
                                    name="Savings (kWh)"
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                {/* Pie Chart - Consumption Distribution */}
                <GlassCard className="min-h-[400px]">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2 mb-4">
                        <PieChart size={20} className="text-pink-400" />
                        Consumption Distribution
                    </h3>
                    <p className="text-gray-400 text-sm mb-6">
                        {groupBy === 'daily' ? 'Weekly breakdown' : groupBy === 'monthly' ? '6-month breakdown' : 'Annual breakdown'}
                    </p>
                    <div className="h-[280px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height={280}>
                            <RePie>
                                <defs>
                                    {currentData.map((_, index) => (
                                        <linearGradient key={`gradient-${index}`} id={`pieGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor={['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'][index % 7]} stopOpacity={0.9} />
                                            <stop offset="100%" stopColor={['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'][index % 7]} stopOpacity={0.6} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <Pie
                                    data={currentData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ n, percent }) => `${n}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    innerRadius={60}
                                    fill="#8884d8"
                                    dataKey="v"
                                    animationDuration={1500}
                                    paddingAngle={2}
                                >
                                    {currentData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={`url(#pieGradient${index})`}
                                            stroke="#1F2937"
                                            strokeWidth={2}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1F2937',
                                        border: '1px solid #4B5563',
                                        borderRadius: '10px',
                                        fontSize: '13px',
                                        padding: '12px'
                                    }}
                                    cursor={false}
                                />
                            </RePie>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>

            {/* LARGE DETAILED SECTION BELOW GRAPH */}
            <GlassCard className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Zap className="text-yellow-400" size={28} />
                    Energy Efficiency & Reduction Strategies ({groupBy.toUpperCase()})
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* DAILY GRAPHICAL REPRESENTATION */}
                    <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 rounded-xl border border-blue-500/20">
                        <h4 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <Calendar size={20} />
                            Daily Pattern Analysis
                        </h4>
                        <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={graphData.daily}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                                    <XAxis dataKey="n" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                                    <YAxis stroke="#9CA3AF" style={{ fontSize: '10px' }} />

                                    <Line
                                        type="monotone"
                                        dataKey="v"
                                        stroke="#3B82F6"
                                        strokeWidth={2}
                                        dot={false}
                                        name="Usage (kWh)"
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="savings"
                                        stroke="#10B981"
                                        strokeWidth={2}
                                        dot={false}
                                        name="Savings (kWh)"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p>• <strong>Peak Day:</strong> Friday (600 kWh)</p>
                            <p>• <strong>Lowest Day:</strong> Sunday (150 kWh)</p>
                            <p>• <strong>Weekly Average:</strong> 368 kWh/day</p>
                        </div>
                    </div>

                    {/* MONTHLY GRAPHICAL REPRESENTATION */}
                    <div className="bg-gradient-to-br from-green-500/10 to-teal-500/10 p-6 rounded-xl border border-green-500/20">
                        <h4 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                            <TrendingUp size={20} />
                            Monthly Trend Analysis
                        </h4>
                        <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={graphData.monthly}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                                    <XAxis dataKey="n" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                                    <YAxis stroke="#9CA3AF" style={{ fontSize: '10px' }} />

                                    <Line
                                        type="monotone"
                                        dataKey="v"
                                        stroke="#10B981"
                                        strokeWidth={2}
                                        dot={false}
                                        name="Consumption (kWh)"
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="savings"
                                        stroke="#F59E0B"
                                        strokeWidth={2}
                                        dot={false}
                                        name="Savings (kWh)"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p>• <strong>Peak Month:</strong> May (14,500 kWh)</p>
                            <p>• <strong>Best Savings:</strong> March (2,200 kWh)</p>
                            <p>• <strong>6-Month Avg:</strong> 12,950 kWh/month</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Current Analysis */}
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                        <h4 className="text-lg font-semibold text-green-400 mb-4">📊 Current Analysis</h4>
                        {groupBy === 'daily' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>Peak Usage Time:</strong> 2:00 PM - 4:00 PM (Friday)</p>
                                <p>• <strong>Average Daily Consumption:</strong> 410 kWh</p>
                                <p>• <strong>Total Weekly Savings:</strong> 340 kWh</p>
                                <p>• <strong>Efficiency Rate:</strong> 82.5%</p>
                            </div>
                        )}
                        {groupBy === 'monthly' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>Highest Usage Month:</strong> May (14,500 kWh)</p>
                                <p>• <strong>Average Monthly Consumption:</strong> 12,950 kWh</p>
                                <p>• <strong>Total Savings (6 months):</strong> 13,200 kWh</p>
                                <p>• <strong>Efficiency Improvement:</strong> +18.5% vs last year</p>
                            </div>
                        )}
                        {groupBy === 'annual' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>3-Year Trend:</strong> Decreasing consumption (-13.3%)</p>
                                <p>• <strong>2025 Projected Savings:</strong> 40,000 kWh</p>
                                <p>• <strong>Total Reduction:</strong> 20,000 kWh from 2023</p>
                                <p>• <strong>ROI Achievement:</strong> 140% target met</p>
                            </div>
                        )}
                    </div>

                    {/* Reduction Strategies */}
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                        <h4 className="text-lg font-semibold text-blue-400 mb-4">💡 Reduction Strategies</h4>
                        {groupBy === 'daily' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>Load Shifting:</strong> Move non-essential tasks to 10 AM → Save 12% energy</p>
                                <p>• <strong>HVAC Optimization:</strong> Reduce cooling during low occupancy → Save 8%</p>
                                <p>• <strong>Lighting Control:</strong> Implement motion sensors → Save 5%</p>
                                <p className="text-green-300 font-semibold mt-4">💰 Potential Daily Savings: ₹850</p>
                            </div>
                        )}
                        {groupBy === 'monthly' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>Pre-Cooling Strategy:</strong> Cool buildings before peak hours → Save ₹15,000/month</p>
                                <p>• <strong>Equipment Scheduling:</strong> Run heavy machinery during off-peak → Save 10%</p>
                                <p>• <strong>Renewable Integration:</strong> Solar panels for daytime load → Save 25%</p>
                                <p className="text-green-300 font-semibold mt-4">💰 Potential Monthly Savings: ₹42,000</p>
                            </div>
                        )}
                        {groupBy === 'annual' && (
                            <div className="space-y-3 text-gray-300">
                                <p>• <strong>Solar Panel Investment:</strong> 500 kW installation → ROI in 3.2 years</p>
                                <p>• <strong>Energy Storage:</strong> Battery system for peak shaving → Save 15%</p>
                                <p>• <strong>Building Automation:</strong> AI-driven HVAC control → Save 20%</p>
                                <p className="text-green-300 font-semibold mt-4">💰 Potential Annual Savings: ₹5,80,000</p>
                            </div>
                        )}
                    </div>

                    {/* Efficiency Calculations */}
                    <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-6 rounded-xl border border-purple-500/20">
                        <h4 className="text-lg font-semibold text-purple-400 mb-4">⚡ Efficiency Metrics</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-300">Energy Intensity</span>
                                <span className="text-white font-bold">2.4 kWh/m²</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-300">Carbon Footprint</span>
                                <span className="text-white font-bold">0.85 kg CO₂/kWh</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-300">Renewable %</span>
                                <span className="text-green-400 font-bold">32%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-300">Waste Heat Recovery</span>
                                <span className="text-yellow-400 font-bold">18%</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Items */}
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 p-6 rounded-xl border border-orange-500/20">
                        <h4 className="text-lg font-semibold text-orange-400 mb-4">🎯 Priority Actions</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">1</div>
                                <p className="text-gray-300 text-sm">Replace 200 outdated LED fixtures → Save 15 kWh/day</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">2</div>
                                <p className="text-gray-300 text-sm">Install smart thermostats in 5 buildings → Save 12%</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">3</div>
                                <p className="text-gray-300 text-sm">Implement power factor correction → Reduce demand charges</p>
                            </div>
                        </div>
                    </div>
                </div>
            </GlassCard>


            {/* DETAILED POPUP DRAWER */}
            <AnimatePresence>
                {showDetails && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end"
                        onClick={() => setShowDetails(false)}
                    >
                        <motion.div
                            initial={{ x: '100%', opacity: 0.5 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: '100%', opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={e => e.stopPropagation()}
                            className="bg-[#0f172a] border-l border-white/10 w-[70%] h-full overflow-hidden flex flex-col shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
                                <div>
                                    <h2 className="text-3xl font-bold text-white">Comprehensive Financial Datasets</h2>
                                    <p className="text-gray-400 mt-1">Detailed breakdown of savings, usage, and efficiency.</p>
                                </div>
                                <button onClick={() => setShowDetails(false)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                                    <X size={28} />
                                </button>
                            </div>

                            <div className="p-8 overflow-y-auto space-y-8 flex-1">
                                <div className="grid grid-cols-1 gap-8">
                                    {/* 1. Daily Electricity Savings */}
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 shadow-lg">
                                        <h3 className="text-yellow-400 font-bold mb-6 flex items-center gap-3 text-xl"><Zap size={24} /> Daily Electricity Savings vs High Usage</h3>
                                        <div className="h-80">
                                            <ResponsiveContainer>
                                                <BarChart data={graphData.daily} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                                    <XAxis dataKey="n" stroke="#94a3b8" tick={{ fontSize: 14 }} />
                                                    <YAxis stroke="#94a3b8" tick={{ fontSize: 14 }} />

                                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                                    <Bar dataKey="v" fill="#EAB308" name="Usage (kW)" radius={[4, 4, 0, 0]} />
                                                    <Bar dataKey="savings" fill="#22C55E" name="Saved (kW)" radius={[4, 4, 0, 0]} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <p className="text-sm text-gray-400 mt-4 bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                                            💡 <strong>Insight:</strong> High usage observed on Fridays due to lab schedules. Optimization recommmended.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        {/* 2. Monthly Water Usage */}
                                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 shadow-lg">
                                            <h3 className="text-blue-400 font-bold mb-6 flex items-center gap-3 text-xl"><Droplets size={24} /> Monthly Water Usage</h3>
                                            <div className="h-64">
                                                <ResponsiveContainer>
                                                    <AreaChart data={graphData.monthly}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                                        <XAxis dataKey="n" stroke="#94a3b8" />

                                                        <Area type="monotone" dataKey="v" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} strokeWidth={3} name="Consumption" />
                                                        <Area type="monotone" dataKey="savings" stroke="#fff" strokeDasharray="5 5" fill="transparent" strokeWidth={2} name="Target" />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <p className="text-sm text-gray-500 mt-4">Target reduction met for 4 consecutive months.</p>
                                        </div>

                                        {/* 3. Waste Distribution */}
                                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 shadow-lg">
                                            <h3 className="text-green-400 font-bold mb-6 flex items-center gap-3 text-xl"><PieChart size={24} /> Waste Distribution</h3>
                                            <div className="flex items-center justify-around h-64">
                                                <div className="h-full w-1/2">
                                                    <ResponsiveContainer>
                                                        <RePie dataKey="value" nameKey="name" data={[
                                                            { name: 'Organic', value: 400 },
                                                            { name: 'Plastic', value: 300 },
                                                            { name: 'Paper', value: 300 },
                                                            { name: 'Metal', value: 200 },
                                                        ]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                                            {[
                                                                { name: 'Organic', color: '#4ADE80' },
                                                                { name: 'Plastic', color: '#60A5FA' },
                                                                { name: 'Paper', color: '#F472B6' },
                                                                { name: 'Metal', color: '#94A3B8' },
                                                            ].map((entry, index) => (
                                                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                                            ))}
                                                        </RePie>
                                                    </ResponsiveContainer>
                                                </div>
                                                <div className="w-1/2 space-y-3">
                                                    <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-green-400"></div> Organic (33%)</div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-blue-400"></div> Plastic (25%)</div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-pink-400"></div> Paper (25%)</div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-gray-400"></div> Metal (17%)</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Financials;
