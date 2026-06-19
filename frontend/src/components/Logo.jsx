import React from 'react';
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
            </div>
        </div>
    );
};

export default Logo;
