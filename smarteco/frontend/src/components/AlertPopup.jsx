import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Zap, Droplets, Trash2 } from 'lucide-react';

const AlertPopup = ({ isOpen, onClose, type, message, title }) => {
    const getAlertConfig = () => {
        switch (type) {
            case 'electricity':
                return {
                    icon: Zap,
                    iconColor: 'text-yellow-400',
                    bgColor: 'bg-yellow-500/10',
                    borderColor: 'border-yellow-500/50',
                    glowColor: 'shadow-yellow-500/20'
                };
            case 'water':
                return {
                    icon: Droplets,
                    iconColor: 'text-blue-400',
                    bgColor: 'bg-blue-500/10',
                    borderColor: 'border-blue-500/50',
                    glowColor: 'shadow-blue-500/20'
                };
            case 'waste':
                return {
                    icon: Trash2,
                    iconColor: 'text-green-400',
                    bgColor: 'bg-green-500/10',
                    borderColor: 'border-green-500/50',
                    glowColor: 'shadow-green-500/20'
                };
            default:
                return {
                    icon: AlertTriangle,
                    iconColor: 'text-orange-400',
                    bgColor: 'bg-orange-500/10',
                    borderColor: 'border-orange-500/50',
                    glowColor: 'shadow-orange-500/20'
                };
        }
    };

    const config = getAlertConfig();
    const Icon = config.icon;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
                    >
                        {/* Popup Card */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 20 }}
                            transition={{ type: 'spring', duration: 0.5 }}
                            onClick={(e) => e.stopPropagation()}
                            className={`relative bg-gray-900/95 backdrop-blur-xl border-2 ${config.borderColor} rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl ${config.glowColor}`}
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>

                            {/* Icon */}
                            <div className={`${config.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse`}>
                                <Icon size={40} className={config.iconColor} />
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl font-bold text-white text-center mb-4">
                                {title}
                            </h2>

                            {/* Message */}
                            <p className="text-gray-300 text-center text-lg mb-8 leading-relaxed">
                                {message}
                            </p>

                            {/* Action Button */}
                            <button
                                onClick={onClose}
                                className={`w-full py-3 ${config.bgColor} hover:opacity-80 ${config.iconColor} border ${config.borderColor} rounded-xl font-bold text-sm transition-all uppercase tracking-wider`}
                            >
                                Acknowledge
                            </button>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default AlertPopup;
