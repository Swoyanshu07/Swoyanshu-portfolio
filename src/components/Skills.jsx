import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillCategories = [
    {
      title: 'Frontend',
      color: 'from-cyber-purple to-purple-600',
      skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Redux']
    },
    {
      title: 'Backend',
      color: 'from-cyber-pink to-pink-600',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'WebSocket']
    },
    {
      title: 'Database',
      color: 'from-cyber-blue to-blue-600',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose', 'Prisma']
    },
    {
      title: 'AI / ML',
      color: 'from-emerald-500 to-teal-600',
      skills: ['TensorFlow', 'OpenCV', 'CNN', 'Computer Vision', 'Deep Learning', 'Python']
    },
    {
      title: 'Tools & Others',
      color: 'from-orange-500 to-red-600',
      skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Linux']
    }
  ];

  return (
    <section id="skills" className="section-container relative overflow-hidden bg-cyber-dark/30">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      {/* Floating Orbs */}
      <motion.div
        animate={{ 
          x: [0, 50, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 right-20 w-72 h-72 bg-cyber-purple/10 rounded-full blur-3xl"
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
            Tech Arsenal
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build powerful applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 group"
            >
              {/* Category Header */}
              <div className="mb-6">
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} mb-4`}>
                  <h3 className="font-display font-bold text-white text-lg">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.3, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="skill-badge"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>

              {/* Hover Effect Line */}
              <motion.div
                className={`h-1 mt-6 rounded-full bg-gradient-to-r ${category.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
              />
            </motion.div>
          ))}
        </div>

        {/* Additional Skills or Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-display font-bold text-white mb-6">
              Currently Exploring
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Next.js', 'TypeScript', 'GraphQL', 'Kubernetes', 'AWS', 'Microservices'].map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="px-6 py-3 bg-gradient-to-r from-cyber-purple/20 to-cyber-pink/20 border border-cyber-purple/50 rounded-full font-accent text-white"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
