import { motion } from 'motion/react';
import { Terminal, Github } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      id="navbar"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass"
    >
      <div className="flex items-center gap-2">
        <Terminal className="w-6 h-6 text-brand-indigo" />
        <span className="text-xl font-display font-bold tracking-tighter text-white">NOVA</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
      </div>

      <div className="flex items-center gap-4">
        <button id="github-btn" className="p-2 text-gray-400 hover:text-white transition-colors">
          <Github className="w-5 h-5" />
        </button>
        <button id="login-btn" className="px-4 py-2 text-sm font-medium text-white hover:text-gray-300 transition-colors">
          Login
        </button>
        <button id="get-started-nav-btn" className="px-4 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
