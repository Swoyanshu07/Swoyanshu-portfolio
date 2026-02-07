import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Brain, Rocket, Award } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Full Stack Developer',
      description: 'Expertise in MERN stack with production-ready applications'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI & ML Enthusiast',
      description: 'Deep learning, Computer Vision, and neural networks'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Problem Solver',
      description: 'Building scalable solutions for real-world challenges'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'CS Graduate',
      description: 'Strong foundation in algorithms and data structures'
    }
  ];

  return (
    <section id="about" className="section-container relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyber-purple rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-cyber-pink rounded-full blur-3xl" />
      </div>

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
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink mx-auto" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative max-w-md mx-auto">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-purple to-cyber-pink rounded-3xl blur-2xl opacity-30 animate-pulse-slow" />
              
              {/* Image container */}
              <div className="relative glass-card p-2 rounded-3xl">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  {/* PHOTO GOES HERE - Replace with your actual photo */}
                  <img
                    src="/profile-photo.jpeg"
                    alt="Swoyanshu Sekhar Swain - Full Stack Developer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/50 to-transparent" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-24 h-24 border-2 border-cyber-purple/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-cyber-pink/30 rounded-lg"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <h3 className="text-3xl font-display font-bold mb-6 text-white">
              Crafting Digital Experiences
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm <span className="text-cyber-purple font-semibold">Swoyanshu Sekhar Swain</span>, 
                a Computer Science Graduate from Biju Patnaik University of Technology with a passion 
                for transforming ideas into powerful digital solutions. My journey in tech is driven 
                by curiosity and a relentless pursuit of excellence.
              </p>
              <p>
                Specializing in the <span className="text-cyber-pink font-semibold">MERN Stack</span>, 
                I build full-stack applications that are not just functional but also scalable and 
                user-centric. From responsive frontends with React.js and Next.js to robust backends 
                with Node.js and Express.js, I enjoy every aspect of the development lifecycle.
              </p>
              <p>
                Beyond web development, I'm deeply fascinated by <span className="text-cyber-purple font-semibold">
                Artificial Intelligence and Computer Vision</span>. I've worked on projects involving 
                deep learning, CNN architectures, and real-time image processing with TensorFlow and 
                OpenCV, exploring how AI can solve complex real-world problems.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, participating in coding 
                competitions and hackathons, or playing cricket. I'm an active member of tech clubs 
                and believe in continuous learning and staying ahead in this ever-evolving tech landscape.
              </p>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6 md:col-span-2"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center"
              >
                <div className="text-cyber-purple mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="font-accent font-semibold text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '5+', label: 'Projects Completed' },
            { number: '10+', label: 'Technologies Mastered' },
            { number: '3', label: 'Certifications' },
            { number: '100%', label: 'Dedication' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-6 text-center"
            >
              <div className="text-4xl font-display font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 font-accent">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
