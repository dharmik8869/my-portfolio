import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Manyaawar E-commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management, payment integration, and analytics dashboard.',
    tags: ['React','JavaScript','Bootstrap'],
    gradient: 'from-purple-500 to-pink-500',
    image: 'https://acropolismall.in/wp-content/uploads/2021/11/Manyavar-.jpg',
    live: 'https://manyawar.onrender.com/',
    github: 'https://github.com/yourname/manyaawar',
  },
  {
    title: 'Nayka Fashion Store',
    description: 'This fashionable outfit is designed to give you a classy and effortless look. Crafted with high-quality material, it ensures maximum comfort and durability. ',
    tags: ['JavaScript', 'CSS', 'HTML', 'Bootstrap'],
    gradient: 'from-cyan-500 to-blue-500',
    image: 'https://cdn.gyftr.com/sbiapp/images/brands/logos/81914_Nykaa-Fashion.png',
    live: 'https://nayka-fashion.onrender.com/',
    github: 'https://github.com/yourname/ai-task-manager',
  },
  {
    title: 'Travel website',
    description: 'Discover the world with ease through our travel platform designed to make your journeys smooth, affordable, and memorable.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    gradient: 'from-green-500 to-emerald-500',
    image: 'https://img.freepik.com/free-photo/view-travel-items-assortment-still-life_23-2149617645.jpg?semt=ais_hybrid&w=740&q=80',
    live: 'https://travel-html.onrender.com/',
    github: 'https://github.com/yourname/social-dashboard',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg">
            Showcasing my best work
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                className="backdrop-blur-lg bg-white/5 rounded-2xl overflow-hidden border border-white/10"
                animate={{
                  scale: hoveredIndex === index ? 1.03 : 1,
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`} />
                  <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-white/10 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-400"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </motion.a>

                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-cyan-400"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Github size={16} />
                      Code
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
