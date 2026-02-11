import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Users } from 'lucide-react';

const skills = [
  { name: 'React & TypeScript', level: 95, color: 'from-cyan-500 to-blue-500' },
  { name: 'Node.js & Express', level: 90, color: 'from-green-500 to-emerald-500' },
  { name: 'UI/UX Design', level: 85, color: 'from-purple-500 to-pink-500' },
  { name: 'Database Design', level: 88, color: 'from-orange-500 to-red-500' },
  { name: 'DevOps & Cloud', level: 82, color: 'from-blue-500 to-cyan-500' },
];

const features = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and efficient code is my passion'
  },
  {
    icon: Palette,
    title: 'Design Focused',
    description: 'Creating beautiful interfaces that users love to interact with'
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimized solutions that deliver exceptional user experiences'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Strong team player with excellent communication skills'
  }
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm a passionate developer who loves turning ideas into reality through code
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="backdrop-blur-lg bg-white/5 rounded-2xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
             Motivated and detail-oriented Full Stack Developer fresher with hands-on experience through training and self-projects. Skilled in frontend technologies like React and backend basics. Looking for an entry-level opportunity to apply my skills, grow as a developer, and contribute to innovative digital solutions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My approach combines technical expertise with creative problem-solving, always
              striving to deliver solutions that exceed expectations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="backdrop-blur-lg bg-white/5 rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <feature.icon className="w-8 h-8 text-purple-400 mb-3" />
                <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Skills</h3>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={skill.name} className="backdrop-blur-lg bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex justify-between mb-3">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 1 + index * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
