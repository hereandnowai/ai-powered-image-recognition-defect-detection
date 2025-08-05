
import React from 'react';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
    return (
        <header className="bg-gray-900/70 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <img 
                            src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" 
                            className="h-9" 
                            alt="HERE AND NOW AI Logo" 
                        />
                    </div>
                     <div className="flex items-center">
                        <button
                            onClick={onLogout}
                            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            aria-label="Logout"
                        >
                            <LogoutIcon className="w-6 h-6" />
                            <span className="hidden sm:block text-sm font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;