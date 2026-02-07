import { motion } from 'framer-motion';
import { Heart, Code2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-white/10 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block mb-6"
          >
            <div className="text-3xl font-display font-bold gradient-text">
              &lt;DEV/&gt;
            </div>
          </motion.div>

          {/* Quote */}
          <p className="text-gray-400 mb-4 max-w-2xl mx-auto">
            "Code is like humor. When you have to explain it, it's bad." - Cory House
          </p>

          {/* Made with Love */}
          <div className="flex items-center justify-center gap-2 text-gray-400 mb-8">
            <span className="font-accent">Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-cyber-pink fill-cyber-pink" />
            </motion.div>
            <span className="font-accent">and</span>
            <Code2 className="w-5 h-5 text-cyber-purple" />
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-gray-500 text-sm font-accent">
              © {currentYear} Swoyanshu Sekhar. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Designed & Built by Swoyanshu
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
