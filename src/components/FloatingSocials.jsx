import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Instagram } from 'lucide-react';

const FloatingSocials = () => {
  const socials = [
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com/Swoyanshu07', label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/swoyanshu-sekhar/', label: 'LinkedIn' },
    { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/swoyanshu_?igsh=dGdmMGRyeG1iYmgy&utm_source=qr', label: 'Twitter' },
    { icon: <Mail className="w-5 h-5" />, href: 'swoyanshusekharswain2004@gmail.com', label: 'Email' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed left-8 bottom-0 z-40 hidden lg:block"
    >
      <div className="flex flex-col items-center gap-6">
        {socials.map((social, index) => (
          <motion.a
            key={index}
            href={social.href}
            whileHover={{ scale: 1.2, x: 5 }}
            className="w-12 h-12 bg-cyber-dark border border-cyber-purple/50 rounded-lg flex items-center justify-center text-cyber-purple hover:bg-cyber-purple hover:text-white hover:border-cyber-purple transition-all"
            aria-label={social.label}
          >
            {social.icon}
          </motion.a>
        ))}
        <div className="w-0.5 h-24 bg-gradient-to-b from-cyber-purple to-transparent" />
      </div>
    </motion.div>
  );
};

export default FloatingSocials;
