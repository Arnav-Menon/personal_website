import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Linkedin, Github } from 'lucide-react';

const Transmission: React.FC = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data
        window.location.href = `mailto:arnavmenon@gmail.com?subject=Transmission from ${formState.name}&body=${formState.message}`;
    };

    return (
        <section id="contact" className="py-20 mb-20">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-500/50"></div>
                <h2 className="text-2xl font-mono font-bold text-cyan-400">
                    <span className="text-white">03.</span> TRANSMISSION
                </h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/50"></div>
            </div>

            <div className="max-w-2xl mx-auto glass-panel p-8 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>

                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2">Initialize Contact Protocol</h3>
                    <p className="text-gray-400">
                        Have a project in mind or want to discuss AI systems? Send a transmission.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-mono text-cyan-400">USER_ID (Name)</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-neural-900/50 border border-white/10 rounded p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                                value={formState.name}
                                onChange={e => setFormState({ ...formState, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-mono text-cyan-400">COMMS_LINK (Email)</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-neural-900/50 border border-white/10 rounded p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                                value={formState.email}
                                onChange={e => setFormState({ ...formState, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-mono text-cyan-400">PAYLOAD (Message)</label>
                        <textarea
                            required
                            rows={4}
                            className="w-full bg-neural-900/50 border border-white/10 rounded p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                            value={formState.message}
                            onChange={e => setFormState({ ...formState, message: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 font-mono font-bold rounded hover:bg-cyan-500/20 transition-all flex items-center justify-center gap-2 group"
                    >
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        INITIATE_TRANSMISSION
                    </button>
                </form>

                <div className="mt-12 flex justify-center gap-8">
                    <a href="https://github.com/Arnav-Menon" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                        <Github className="w-5 h-5" />
                        <span className="font-mono text-sm">GITHUB</span>
                    </a>
                    <a href="https://www.linkedin.com/in/arnav-menon/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                        <Linkedin className="w-5 h-5" />
                        <span className="font-mono text-sm">LINKEDIN</span>
                    </a>
                    <a href="mailto:arnavmenon@gmail.com" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                        <Mail className="w-5 h-5" />
                        <span className="font-mono text-sm">EMAIL</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Transmission;
