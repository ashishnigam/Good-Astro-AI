import React from 'react';
import { Moon, User, Menu } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeaderProps {
    onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-parchment/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="md:hidden" onClick={onMenuClick}>
                        <Menu className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Moon className="w-6 h-6 text-divine-saffron" />
                        <span className="text-xl font-serif font-bold text-mystic-midnight">VedicPath</span>
                    </div>
                </div>

                <nav className="hidden md:flex items-center gap-6">
                    <a href="#" className="text-sm font-medium hover:text-divine-saffron transition-colors">Dashboard</a>
                    <a href="#" className="text-sm font-medium hover:text-divine-saffron transition-colors">Insights</a>
                    <a href="#" className="text-sm font-medium hover:text-divine-saffron transition-colors">History</a>
                </nav>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                        <User className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
};
