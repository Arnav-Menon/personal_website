import React, { type ReactNode } from 'react';
import NeuralBackground from './NeuralBackground';

interface LayoutProps {
    children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-neural-900 text-white selection:bg-cyan-500/30">
            <NeuralBackground />

            <div className="relative z-10 container mx-auto px-4 py-8 md:px-8">
                <header className="flex justify-between items-center mb-12">
                    <div className="text-2xl font-mono font-bold tracking-tighter text-cyan-400">
                        ARNAV.MENON<span className="text-white">_</span>
                    </div>
                    <nav className="hidden md:flex gap-6 text-sm font-mono text-gray-400">
                        <a href="#about" className="hover:text-cyan-400 transition-colors">./ABOUT</a>
                        <a href="#projects" className="hover:text-cyan-400 transition-colors">./PROJECTS</a>
                        <a href="#contact" className="hover:text-cyan-400 transition-colors">./CONTACT</a>
                    </nav>
                </header>

                <main>
                    {children}
                </main>

                <footer className="mt-20 py-8 border-t border-white/5 text-center text-xs font-mono text-gray-600">
                    SYSTEM_STATUS: ONLINE // © {new Date().getFullYear()} ARNAV MENON
                </footer>
            </div>
        </div>
    );
};

export default Layout;
