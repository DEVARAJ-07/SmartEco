import React from 'react';

const ArchitectureDiagram = () => {
    return (
        <div className="w-full bg-[#0a0d24]/60 border border-white/5 rounded-3xl p-8 relative overflow-hidden backdrop-blur-md">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center pb-6 border-b border-white/5 mb-8">
                <div>
                    <h3 className="text-sm font-bold text-white tracking-wide uppercase font-sans">System Architecture Diagram</h3>
                    <p className="text-[10px] text-gray-500 font-sans">2D logical diagram showing services, APIs, database, and telemetry channels</p>
                </div>
                <div className="flex gap-5 text-[9px] font-sans mt-4 md:mt-0 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5 text-[#a78bfa]"><span className="w-2.5 h-2.5 rounded-full bg-[#a78bfa]" /> WebSocket</span>
                    <span className="flex items-center gap-1.5 text-[#22d3ee]"><span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]" /> REST API</span>
                    <span className="flex items-center gap-1.5 text-[#34d399]"><span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" /> Database</span>
                </div>
            </div>

            {/* SVG Diagram Canvas */}
            <div className="relative w-full overflow-x-auto scrollbar-hide py-4 flex justify-center">
                <svg width="960" height="420" viewBox="0 0 960 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="min-w-[900px]">
                    <defs>
                        {/* Standard 2D arrow head marker */}
                        <marker 
                            id="arrow" 
                            viewBox="0 0 10 10" 
                            refX="8" 
                            refY="5" 
                            markerWidth="6" 
                            markerHeight="6" 
                            orient="auto-start-reverse"
                        >
                            <path d="M 0 1.5 L 8 5 L 0 8.5 Z" fill="#4b5563" />
                        </marker>
                    </defs>

                    {/* --- SWIMLANES (Visual Segments) --- */}
                    
                    {/* Swimlane 1: Client Application */}
                    <g>
                        <rect x="30" y="30" width="260" height="370" rx="16" fill="rgba(255, 255, 255, 0.01)" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                        <text x="160" y="55" fill="rgba(255, 255, 255, 0.3)" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle" letterSpacing="0.1em">CLIENT SIDE APPLICATION</text>
                    </g>

                    {/* Swimlane 2: Orchestration Server */}
                    <g>
                        <rect x="320" y="30" width="280" height="370" rx="16" fill="rgba(255, 255, 255, 0.01)" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                        <text x="460" y="55" fill="rgba(255, 255, 255, 0.3)" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle" letterSpacing="0.1em">ORCHESTRATION SERVER</text>
                    </g>

                    {/* Swimlane 3: Services & Databases */}
                    <g>
                        <rect x="630" y="30" width="300" height="370" rx="16" fill="rgba(255, 255, 255, 0.01)" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                        <text x="780" y="55" fill="rgba(255, 255, 255, 0.3)" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle" letterSpacing="0.1em">SERVICES & DATA LAYERS</text>
                    </g>


                    {/* --- CONNECTION PATHS (2D Lines) --- */}

                    {/* useWS Hook -> React UI Console */}
                    <path d="M 160,250 L 160,165" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow)" />
                    
                    {/* React UI Console -> FastAPI Server */}
                    <path d="M 260,122.5 L 340,122.5" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrow)" />

                    {/* WS Broadcaster -> useWebSocket Hook */}
                    <path d="M 350,242.5 L 310,242.5 L 310,282.5 L 260,282.5" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow)" />

                    {/* FastAPI Server -> WS Broadcaster */}
                    <path d="M 460,155 L 460,200" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />

                    {/* IoT Simulator -> FastAPI Server */}
                    <path d="M 350,362.5 L 310,362.5 L 310,122.5 L 340,122.5" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrow)" />

                    {/* FastAPI Server -> MongoDB Atlas */}
                    <path d="M 570,122.5 L 660,122.5" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />

                    {/* FastAPI Server -> AI ML Engine (anomaly prediction & training) */}
                    <path d="M 570,122.5 L 600,122.5 L 600,242.5 L 660,242.5" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* AI ML Engine -> FastAPI Server (predictions return) */}
                    <path d="M 670,230 L 620,230 L 620,110 L 570,110" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />

                    {/* FastAPI Server -> Twilio Gateway */}
                    <path d="M 570,122.5 L 600,122.5 L 600,362.5 L 660,362.5" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />

                    {/* MongoDB Atlas -> AI ML Engine (Data training source) */}
                    <path d="M 780,155 L 780,200" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />


                    {/* --- NODES (Clean 2D Cards with side highlighting) --- */}

                    {/* React UI Console */}
                    <g>
                        <rect x="60" y="90" width="200" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="60" y="90" width="4" height="65" fill="#8b5cf6" rx="2" />
                        <text x="76" y="117" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">React Console UI</text>
                        <text x="76" y="136" fill="#a78bfa" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">App.jsx (Client Hub)</text>
                    </g>

                    {/* useWebSocket Hook */}
                    <g>
                        <rect x="60" y="250" width="200" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="60" y="250" width="4" height="65" fill="#a78bfa" rx="2" />
                        <text x="76" y="277" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">useWebSocket() Hook</text>
                        <text x="76" y="296" fill="#c084fc" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Live Websocket Client</text>
                    </g>

                    {/* FastAPI Server */}
                    <g>
                        <rect x="350" y="90" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="350" y="90" width="4" height="65" fill="#06b6d4" rx="2" />
                        <text x="366" y="117" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">FastAPI Server</text>
                        <text x="366" y="136" fill="#22d3ee" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">main.py (REST & WS Router)</text>
                    </g>

                    {/* WS Broadcaster */}
                    <g>
                        <rect x="350" y="210" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="350" y="210" width="4" height="65" fill="#818cf8" rx="2" />
                        <text x="366" y="237" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">WS Broadcaster</text>
                        <text x="366" y="256" fill="#818cf8" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">ws_manager.py (Broadcaster)</text>
                    </g>

                    {/* IoT Simulator */}
                    <g>
                        <rect x="350" y="330" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="350" y="330" width="4" height="65" fill="#0ea5e9" rx="2" />
                        <text x="366" y="357" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">IoT Simulator</text>
                        <text x="366" y="376" fill="#38bdf8" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">simulator.py (1Hz Telemetry)</text>
                    </g>

                    {/* MongoDB Atlas Database */}
                    <g>
                        <rect x="670" y="90" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="670" y="90" width="4" height="65" fill="#10b981" rx="2" />
                        <text x="686" y="117" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">MongoDB Atlas</text>
                        <text x="686" y="136" fill="#34d399" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">database.py (Telemetry logs)</text>
                    </g>

                    {/* AI ML Analytics Engine */}
                    <g>
                        <rect x="670" y="210" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="670" y="210" width="4" height="65" fill="#d946ef" rx="2" />
                        <text x="686" y="237" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">AI ML Engine</text>
                        <text x="686" y="256" fill="#c084fc" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">auto_trainer.py (RandomForest)</text>
                    </g>

                    {/* Twilio SMS Alerts Gateway */}
                    <g>
                        <rect x="670" y="330" width="220" height="65" rx="8" fill="#0b0c16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <rect x="670" y="330" width="4" height="65" fill="#f97316" rx="2" />
                        <text x="686" y="357" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">Twilio SMS Gateway</text>
                        <text x="686" y="376" fill="#fb923c" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">sms_notifier.py (SMS dispatcher)</text>
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default ArchitectureDiagram;
