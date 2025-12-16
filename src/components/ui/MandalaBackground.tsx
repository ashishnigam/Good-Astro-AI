import React from 'react';
import { motion } from 'framer-motion';

export const MandalaBackground: React.FC = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-5">
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px]"
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            >
                <svg viewBox="0 0 100 100" className="w-full h-full text-divine-saffron fill-current">
                    {/* Simple Mandala Pattern representation */}
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <path d="M50 2 A48 48 0 0 1 98 50 A48 48 0 0 1 50 98 A48 48 0 0 1 2 50 A48 48 0 0 1 50 2 Z" fill="none" stroke="currentColor" strokeWidth="0.2" />
                    {/* Petals */}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <path
                            key={i}
                            d="M50 50 Q 60 20 50 10 Q 40 20 50 50"
                            transform={`rotate(${i * 30} 50 50)`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.5"
                        />
                    ))}
                </svg>
            </motion.div>
        </div>
    );
};
