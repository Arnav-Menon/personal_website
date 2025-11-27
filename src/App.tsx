
import Layout from './components/Layout';
import CommandPalette from './components/CommandPalette';
import SystemSpecs from './components/SystemSpecs';
import DataModules from './components/DataModules';
import Transmission from './components/Transmission';
import { motion } from 'framer-motion';

function App() {
  return (
    <Layout>
      <CommandPalette />

      <section className="min-h-[80vh] flex flex-col justify-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2 mb-4 text-cyan-400 font-mono text-sm">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            SYSTEM_READY
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Building Intelligent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Systems & Agents
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-8">
            I'm Arnav Menon. I engineer high-performance AI/ML systems and autonomous agents.
            Currently optimizing the future at Carnegie Mellon.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 font-mono rounded hover:bg-cyan-500/20 transition-all"
            >
              INITIALIZE_CONTACT()
            </button>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 border border-white/10 text-gray-300 font-mono rounded hover:bg-white/5 transition-all"
            >
              VIEW_LOGS()
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-0 animate-bounce text-gray-500 font-mono text-sm">
          ↓ SCROLL_TO_CONTINUE
        </div>
      </section>

      <SystemSpecs />
      <DataModules />
      <Transmission />
    </Layout>
  );
}

export default App;
