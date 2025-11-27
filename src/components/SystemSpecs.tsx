import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Globe, Terminal } from 'lucide-react';

const SystemSpecs: React.FC = () => {
    const skills = [
        { name: 'Python / PyTorch', level: 95, icon: Terminal },
        { name: 'C++ / CUDA', level: 85, icon: Cpu },
        { name: 'Distributed Systems', level: 90, icon: Globe },
        { name: 'Docker / Kubernetes', level: 88, icon: Database },
    ];

    return (
        <section id="about" className="py-20">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-500/50"></div>
                <h2 className="text-2xl font-mono font-bold text-cyan-400">
                    <span className="text-white">01.</span> SYSTEM_SPECS
                </h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/50"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="glass-panel p-8 rounded-lg relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-cyan-400" />
                        Core Architecture
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        I am a Computer Engineering graduate from UC Riverside, currently pursuing my MS in ECE at Carnegie Mellon University with a concentration in AI/ML Systems.
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                        My primary function is architecting scalable machine learning systems and autonomous agents. I bridge the gap between theoretical AI models and high-performance production infrastructure.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    {skills.map((skill, index) => (
                        <div key={skill.name} className="group">
                            <div className="flex justify-between mb-2 font-mono text-sm">
                                <span className="text-gray-300 flex items-center gap-2">
                                    <skill.icon className="w-4 h-4 text-cyan-500" />
                                    {skill.name}
                                </span>
                                <span className="text-cyan-400">{skill.level}%</span>
                            </div>
                            <div className="h-2 bg-neural-800 rounded-full overflow-hidden border border-white/5">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: index * 0.1 }}
                                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 relative"
                                >
                                    <div className="absolute inset-0 bg-white/20 group-hover:animate-pulse"></div>
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SystemSpecs;
