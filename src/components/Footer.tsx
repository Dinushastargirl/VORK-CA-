import { Terminal, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="pt-24 pb-12 border-t border-brand-border bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-8 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Terminal className="w-6 h-6 text-brand-indigo" />
              <span className="text-xl font-display font-bold tracking-tighter text-white">NOVA</span>
            </div>
            <p className="max-w-xs text-gray-500 text-sm leading-relaxed mb-6">
              Building the next generation of infrastructure for high-performance 
              engineering teams worldwide.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
              <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm">Product</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-brand-border/50 text-[10px] uppercase font-bold tracking-widest text-gray-600">
          <div>© {currentYear} Nova Infrastructure Inc. All rights reserved.</div>
          <div className="flex gap-8">
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Status</span>
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
