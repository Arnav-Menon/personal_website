import React from 'react';
import { motion } from 'framer-motion';
import { Folder, ExternalLink, Github, Database, Cpu, MessageSquare } from 'lucide-react';

const DataModules: React.FC = () => {
    const projects = [
        {
            title: 'LangAgent',
            description: 'Custom AI agents framework using YAML/JSON. Define tools, memory, and behavior in code. Powered by Next.js, Supabase, and OpenRouter.',
            tech: ['TypeScript', 'Next.js', 'Supabase', 'AI'],
            link: 'https://github.com/Arnav-Menon/LangAgent',
            icon: MessageSquare,
            color: 'from-cyan-500 to-blue-500'
        },
        {
            title: 'Cloudbag',
            description: 'Social media platform deployed on OpenStack. Integrates Databag for storage and Hadoop for big-data processing.',
            tech: ['Go', 'OpenStack', 'Hadoop', 'Distributed Systems'],
            link: 'https://github.com/Arnav-Menon/cloudbag',
            icon: Database,
            color: 'from-purple-500 to-pink-500'
        },
        {
            title: 'Movie Recommender',
            description: 'ML evaluation framework built with Python, FastAPI, Pandas, and Scikit-learn. Leverages Docker and Kafka for real-time streaming.',
            tech: ['Python', 'FastAPI', 'Kafka', 'Docker'],
            link: 'https://github.com/Arnav-Menon/movie-recommender-system',
            icon: Cpu,
            color: 'from-green-500 to-emerald-500'
        },
        {
            title: 'Chima-Rufus',
            description: 'Tool aimed at preparing web data for use in Retrieval-Augmented Generation (RAG) agents.',
            tech: ['Python', 'RAG', 'Data Engineering'],
            link: 'https://github.com/Arnav-Menon/chima-rufus',
            icon: Folder,
            color: 'from-orange-500 to-red-500'
        }
    ];

    return (
        <section id="projects" className="py-20">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-500/50"></div>
                <h2 className="text-2xl font-mono font-bold text-cyan-400">
                    <span className="text-white">02.</span> DATA_MODULES
                </h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/50"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <motion.a
                        key={project.title}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group glass-panel p-6 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg bg-gradient-to-br ${project.color} bg-opacity-10`}>
                                <project.icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex gap-3">
                                <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                            {project.title}
                        </h3>

                        <p className="text-gray-400 text-sm mb-6 leading-relaxed h-20 overflow-hidden">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tech.map(t => (
                                <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-cyan-200/70 border border-white/5">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
};

export default DataModules;
