import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="education" className="section-container relative overflow-hidden bg-cyber-dark/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      {/* Floating Orb */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl"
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
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink mx-auto" />
        </motion.div>

        {/* Education Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* B.Tech */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-purple/10 to-cyber-pink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyber-purple to-cyber-pink opacity-10 blur-2xl" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="w-20 h-20 bg-gradient-to-br from-cyber-purple to-cyber-pink rounded-2xl flex items-center justify-center mb-6"
              >
                <GraduationCap className="w-10 h-10 text-white" />
              </motion.div>

              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Bachelor of Technology
              </h3>
              <p className="text-xl md:text-2xl text-cyber-purple font-accent mb-6">
                Computer Science & Engineering
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cyber-dark rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-cyber-purple" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">University</p>
                    <p className="text-white font-accent font-semibold">Biju Patnaik University of Technology (BPUT)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cyber-dark rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-cyber-pink" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p className="text-white font-accent font-semibold">2022 - 2026</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 md:col-span-2">
                  <div className="w-12 h-12 bg-cyber-dark rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-cyber-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white font-accent font-semibold">Odisha, India</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h4 className="text-lg font-accent font-semibold text-white mb-4">
                  Key Learnings
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    'Data Structures & Algorithms',
                    'Web Development (MERN Stack)',
                    'Machine Learning & AI',
                    'Computer Vision & Deep Learning',
                    'Database Management Systems',
                    'Object-Oriented Programming',
                    'Operating Systems',
                    'Software Engineering Principles'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-400">
                      <span className="text-cyber-purple">▹</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 12th Standard */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="glass-card p-6 md:p-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/5 to-cyber-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyber-pink to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    12th Standard (CHSE)
                  </h3>
                  <p className="text-cyber-pink font-accent mb-4">
                    Kalinga Bharati Residential School
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4 text-cyber-pink" />
                      <span>Completed: 2022</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4 text-cyber-pink" />
                      <span>Odisha, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 10th Standard */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="glass-card p-6 md:p-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/5 to-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyber-blue to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    10th Standard (BSE)
                  </h3>
                  <p className="text-cyber-blue font-accent mb-4">
                    Erasama High School
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4 text-cyber-blue" />
                      <span>Completed: 2020</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4 text-cyber-blue" />
                      <span>Odisha, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Throughout my academic journey, I've maintained a strong focus on practical application, 
            working on numerous projects that bridge theoretical knowledge with real-world solutions.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education;
