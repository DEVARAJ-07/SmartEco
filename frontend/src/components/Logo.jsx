import React from 'react';
<<<<<<< HEAD
import emblemImg from '../assets/smarteco_emblem_only.png';

const Logo = ({ size = 'md' }) => {
    if (size === 'lg') {
        // Vertical layout for homepage hero
        return (
            <div className="flex flex-col items-center gap-4 text-center select-none group">
                <img 
                    src={emblemImg} 
                    alt="SmartEco" 
                    style={{ height: '110px' }}
                    className="w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_15px_rgba(184,115,81,0.2)]"
                />
                <div className="flex flex-col select-none mt-2">
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-wider uppercase leading-none font-sans">
                        <span className="text-gray-300">Smart</span>
                        <span className="text-[#c07d53] drop-shadow-[0_0_15px_rgba(184,115,81,0.45)]">Eco</span>
                    </span>
                </div>
            </div>
        );
    }

    // Horizontal layout for header and other elements
    const heightVal = size === 'sm' ? '32px' : '44px';
    const fontSize = size === 'sm' ? 'text-lg' : 'text-xl';

    return (
        <div className="flex items-center gap-2.5 text-left select-none group">
            <img 
                src={emblemImg} 
                alt="SmartEco" 
                style={{ height: heightVal }}
                className="w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(184,115,81,0.15)]"
            />
            <div className="flex flex-col select-none">
                <span className={`${fontSize} font-bold tracking-wide uppercase leading-none font-sans`}>
                    <span className="text-gray-400">Smart</span>
                    <span className="text-[#c07d53] drop-shadow-[0_0_10px_rgba(184,115,81,0.3)]">Eco</span>
                </span>
=======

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
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            </div>
        </div>
    );
};

export default Logo;
