import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';

const ResumeButton = () => {
  return (
    <motion.a
      href="/resume.pdf"
      download="Swoyanshu_Sekhar_Swain_Resume.pdf"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.1 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-purple rounded-full font-accent font-bold text-lg text-white relative overflow-hidden group transition-all duration-500 shadow-lg shadow-cyber-purple/50 hover:shadow-2xl hover:shadow-cyber-pink/60"
    >
      {/* Animated Background Shine */}
      <span className="absolute inset-0 w-full h-full">
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </span>

      {/* Pulse Animation */}
      <span className="absolute inset-0 rounded-full border-2 border-white/40 animate-ping opacity-0 group-hover:opacity-100" />

      {/* Icon */}
      <span className="relative z-10 flex items-center justify-center w-8 h-8 bg-white/20 rounded-full group-hover:rotate-12 transition-transform duration-300">
        <FileText className="w-5 h-5" />
      </span>

      {/* Text */}
      <span className="relative z-10">Download Resume</span>

      {/* Download Icon */}
      <span className="relative z-10 group-hover:translate-y-1 transition-transform duration-300">
        <Download className="w-5 h-5" />
      </span>

      {/* Corner Glow */}
      <span className="absolute -top-2 -right-2 w-4 h-4 bg-cyber-pink rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity" />
      <span className="absolute -bottom-2 -left-2 w-4 h-4 bg-cyber-purple rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity" />
    </motion.a>
  );
};

export default ResumeButton;
