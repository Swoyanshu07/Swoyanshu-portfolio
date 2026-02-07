import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, CheckCircle, BookOpen } from 'lucide-react';

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const certifications = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      issuer: 'CTTC (Centre for Technology & Training Centre)',
      year: '2024',
      icon: <Award className="w-8 h-8" />,
      color: 'from-cyber-purple to-purple-600',
      skills: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Model Training']
    },
    {
      title: 'MERN Stack Web Development',
      issuer: 'Apna College',
      year: '2024',
      icon: <BookOpen className="w-8 h-8" />,
      color: 'from-cyber-pink to-pink-600',
      skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js']
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'Apna College',
      year: '2024',
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'from-cyber-blue to-blue-600',
      skills: ['DSA', 'Problem Solving', 'Algorithms', 'Complexity Analysis']
    }
  ];

  return (
    <section id="certifications" className="section-container relative overflow-hidden bg-cyber-dark/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      {/* Floating Orb */}
      <motion.div
        animate={{ 
          x: [0, 50, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-pink/10 rounded-full blur-3xl"
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold gradient-text mb-4">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional certifications validating my expertise in web development, AI/ML, and computer science fundamentals
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="glass-card p-6 relative overflow-hidden group"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                {cert.icon}
              </motion.div>

              {/* Certificate Title */}
              <h3 className="text-xl font-display font-bold text-white mb-2">
                {cert.title}
              </h3>

              {/* Issuer */}
              <p className="text-cyber-purple font-accent mb-2">
                {cert.issuer}
              </p>

              {/* Year */}
              <p className="text-gray-400 text-sm mb-4">
                Completed: {cert.year}
              </p>

              {/* Skills Covered */}
              <div className="border-t border-white/10 pt-4">
                <p className="text-xs text-gray-500 mb-2">Skills Covered:</p>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-cyber-dark/50 border border-white/10 rounded text-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Corner */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.color} opacity-5 blur-xl group-hover:opacity-20 transition-opacity`} />
            </motion.div>
          ))}
        </div>

        {/* Additional Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            Continuously learning and earning certifications to stay updated with the latest technologies and industry best practices.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Certifications;
