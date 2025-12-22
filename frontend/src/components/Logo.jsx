import React from 'react';

const Logo = ({ size = 'md' }) => {
    return (
        <div className="flex items-center gap-1 group">
            {/* Logo Icon - Exact design from image */}
            <div className="relative w-20 h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                {/* Glowing background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-400 rounded-2xl opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-300"></div>

                {/* Logo design matching the uploaded image */}
                <div className="relative flex items-center justify-center">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Big Green G */}
                        <text
                            x="15"
                            y="55"
                            fontSize="48"
                            fontWeight="bold"
                            fill="#10B981"
                            fontFamily="system-ui, -apple-system, sans-serif"
                            style={{ filter: 'drop-shadow(0 0 15px rgba(16, 185, 129, 0.6))' }}
                        >
                            G
                        </text>

                        {/* Small White c - positioned to overlap */}
                        <text
                            x="50"
                            y="55"
                            fontSize="32"
                            fontWeight="bold"
                            fill="#FFFFFF"
                            fontFamily="system-ui, -apple-system, sans-serif"
                            style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.4))' }}
                        >
                            c
                        </text>
                    </svg>
                </div>
            </div>

            {/* Brand Name - "Gcamp" */}
            <div className="flex flex-col">
                <h1 className="text-3xl font-bold transition-all duration-300">
                    <span className="text-green-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">G</span>
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">camp</span>
                </h1>
            </div>
        </div>
    );
};

export default Logo;
