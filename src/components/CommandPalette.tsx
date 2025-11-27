import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, User, Code, Mail } from 'lucide-react';

const CommandPalette: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const commands = [
        { id: 'about', label: 'System Specs (About)', icon: User, action: () => scrollTo('about') },
        { id: 'projects', label: 'Data Modules (Projects)', icon: Code, action: () => scrollTo('projects') },
        { id: 'contact', label: 'Transmission (Contact)', icon: Mail, action: () => scrollTo('contact') },
        { id: 'github', label: 'Access GitHub', icon: Terminal, action: () => window.open('https://github.com/Arnav-Menon', '_blank') },
    ];

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    const filteredCommands = commands.filter(cmd =>
        cmd.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="relative w-full max-w-lg bg-neural-800 border border-cyan-500/30 rounded-lg shadow-2xl shadow-cyan-500/10 overflow-hidden"
                    >
                        <div className="flex items-center px-4 py-3 border-b border-white/10">
                            <Search className="w-5 h-5 text-gray-400 mr-3" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Type a command..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 font-mono"
                            />
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                                <span className="px-1.5 py-0.5 bg-white/10 rounded">ESC</span>
                            </div>
                        </div>

                        <div className="max-h-[300px] overflow-y-auto py-2">
                            {filteredCommands.length > 0 ? (
                                filteredCommands.map((cmd, index) => (
                                    <button
                                        key={cmd.id}
                                        onClick={cmd.action}
                                        className="w-full flex items-center px-4 py-3 text-left hover:bg-cyan-500/10 transition-colors group"
                                    >
                                        <cmd.icon className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 mr-3 transition-colors" />
                                        <span className="text-gray-300 group-hover:text-white font-mono">{cmd.label}</span>
                                        {index === 0 && query === '' && (
                                            <span className="ml-auto text-xs text-gray-600 group-hover:text-cyan-500/50">⏎</span>
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="px-4 py-8 text-center text-gray-500 font-mono text-sm">
                                    No commands found.
                                </div>
                            )}
                        </div>

                        <div className="px-4 py-2 bg-neural-900/50 border-t border-white/5 text-[10px] text-gray-500 font-mono flex justify-between">
                            <span>NEURAL_NAV_SYSTEM v1.0</span>
                            <span>Use ↑↓ to navigate</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
