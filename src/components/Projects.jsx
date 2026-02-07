import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { ExternalLink, Github, X, Code2, Sparkles } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Spotify Clone',
      description: 'Full-stack music streaming application with real-time playback',
      longDescription: 'A comprehensive music streaming platform built with the MERN stack. Features include user authentication, playlist creation and management, real-time music data integration with Spotify API, search functionality, and a responsive player interface. Implemented Redux for state management and secure user authentication.',
      tech: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Spotify API'],
      features: [
        'User authentication & authorization',
        'Create and manage playlists',
        'Real-time music data integration',
        'Search songs, artists, albums',
        'Responsive player interface',
        'State management with Redux'
      ],
      github: 'https://github.com/SwoyamSekhar',
      live: '#',
      gradient: 'from-green-500 to-emerald-600',
      icon: '🎵'
    },
    {
      id: 2,
      title: 'AI Crop Disease Detection',
      description: 'AI-powered system to detect crop diseases from leaf images',
      longDescription: 'An AI-driven agricultural system that uses Convolutional Neural Networks to identify crop diseases from leaf images. The model was trained on thousands of images and provides disease-specific treatment recommendations to assist farmers in early diagnosis and crop management, helping prevent crop losses.',
      tech: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'Flask', 'MongoDB'],
      features: [
        'Image upload and preprocessing',
        'CNN-based disease classification',
        'High accuracy disease detection',
        'Treatment recommendations',
        'Support for multiple crop types',
        'Web-based interface with Flask'
      ],
      github: 'https://github.com/SwoyamSekhar',
      live: '#',
      gradient: 'from-amber-500 to-orange-600',
      icon: '🌾'
    },
    {
      id: 3,
      title: 'Face Detection System',
      description: 'Real-time face detection using OpenCV and TensorFlow',
      longDescription: 'A real-time face detection system built with OpenCV and TensorFlow. Capable of detecting human faces from both uploaded images and live video streams. Deployed as a Flask-based web application with webcam integration, allowing users to access face detection through a browser interface.',
      tech: ['Python', 'OpenCV', 'TensorFlow', 'Flask', 'NumPy'],
      features: [
        'Real-time webcam face detection',
        'Upload images for face detection',
        'Accurate facial recognition',
        'Browser-based interface',
        'Performance optimized',
        'Multi-face detection capability'
      ],
      github: 'https://github.com/SwoyamSekhar',
      live: '#',
      gradient: 'from-blue-500 to-cyan-600',
      icon: '👤'
    },
    {
      id: 4,
      title: 'E-Commerce Store',
      description: 'Full-featured online store with payment integration',
      longDescription: 'A complete e-commerce solution built with the MERN stack and Stripe payment integration. Features include product catalog, shopping cart, user authentication, order management, secure payment processing with Stripe API, and RESTful APIs for all operations. Fully responsive and optimized for performance.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API'],
      features: [
        'Product catalog with search & filters',
        'Shopping cart functionality',
        'Secure payment with Stripe API',
        'User authentication & profiles',
        'Order tracking & management',
        'RESTful API architecture'
      ],
      github: 'https://github.com/SwoyamSekhar',
      live: '#',
      gradient: 'from-purple-500 to-pink-600',
      icon: '🛒'
    },
    {
      id: 5,
      title: 'Pet Adoption Website',
      description: 'Platform connecting pet lovers with adoptable pets',
      longDescription: 'A full-stack pet adoption platform built with the MERN stack. Helps connect potential pet owners with animals in need of homes. Features include pet listings, search and filter functionality, user profiles, adoption request management, and a responsive interface for seamless browsing across devices.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'Browse adoptable pets',
        'Search and filter functionality',
        'User authentication system',
        'Adoption request management',
        'Pet profile pages',
        'Responsive design'
      ],
      github: 'https://github.com/SwoyamSekhar',
      live: '#',
      gradient: 'from-rose-500 to-pink-600',
      icon: '🐾'
    }
  ];

  return (
    <section id="projects" className="section-container relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-purple rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-pink rounded-full blur-3xl" />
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
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-cyber-purple w-8 h-8" />
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold gradient-text">
              Featured Projects
            </h2>
            <Sparkles className="text-cyber-pink w-8 h-8" />
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my best work - from full-stack web applications to AI-powered solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedProject(project)}
              className="glass-card p-8 cursor-pointer group relative overflow-hidden"
            >
              {/* Gradient Overlay on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className="text-6xl mb-4">{project.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-cyber-purple transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 text-xs font-accent rounded-full bg-gradient-to-r ${project.gradient} bg-opacity-20 text-white border border-white/20`}
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 4 && (
                  <span className="px-3 py-1 text-xs font-accent rounded-full bg-cyber-dark text-gray-400">
                    +{project.tech.length - 4} more
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2 bg-cyber-dark border border-cyber-purple/50 rounded-lg text-sm font-accent text-white hover:bg-cyber-purple/20 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Code
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.live}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyber-purple to-cyber-pink rounded-lg text-sm font-accent text-white hover:shadow-lg hover:shadow-cyber-purple/50 transition-shadow"
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </motion.a>
              </div>

              {/* Corner Decoration */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${project.gradient} opacity-10 blur-2xl group-hover:opacity-30 transition-opacity`} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-cyber-dark rounded-full hover:bg-cyber-purple/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Modal Content */}
              <div className="text-6xl mb-6">{selectedProject.icon}</div>
              <h3 className="text-3xl font-display font-bold gradient-text mb-4">
                {selectedProject.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {selectedProject.longDescription}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-cyber-purple" />
                  Key Features
                </h4>
                <ul className="grid md:grid-cols-2 gap-3">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-400">
                      <span className="text-cyber-purple mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Tech Stack */}
              <div className="mb-8">
                <h4 className="text-xl font-display font-bold text-white mb-4">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-4 py-2 rounded-lg bg-gradient-to-r ${selectedProject.gradient} bg-opacity-20 text-white border border-white/20 font-accent`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={selectedProject.github}
                  className="flex items-center gap-2 px-6 py-3 bg-cyber-dark border-2 border-cyber-purple rounded-lg font-accent text-white hover:bg-cyber-purple/20 transition-colors"
                >
                  <Github className="w-5 h-5" />
                  View Source Code
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={selectedProject.live}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyber-purple to-cyber-pink rounded-lg font-accent text-white hover:shadow-lg hover:shadow-cyber-purple/50 transition-shadow"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
