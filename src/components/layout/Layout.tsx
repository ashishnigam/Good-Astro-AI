import React from 'react';
import { Header } from './Header';
import { MandalaBackground } from '../ui/MandalaBackground';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-parchment text-mystic-midnight relative font-sans">
            <MandalaBackground />
            <div className="relative z-10 flex flex-col min-h-screen">
                <Header />
                <main className="flex-1 container mx-auto px-4 py-8">
                    {children}
                </main>
            </div>
        </div>
    );
};
