
import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-black">AA</div>
          <div>
            <div className="font-bold">Aniruddha Adak</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Full Stack Engineer</div>
          </div>
        </div>

        <div className="text-sm text-gray-400 flex items-center gap-1.5">
          Made with <Heart size={14} className="text-red-500 fill-red-500" /> by Aniruddha &copy; {new Date().getFullYear()}
        </div>

        <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
