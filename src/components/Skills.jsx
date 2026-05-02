import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JS', 'React', 'WordPress']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'MongoDB', 'SQL', 'Firebase']
  },
  {
    category: 'Tools & Design',
    items: ['Figma', 'WordPress', 'Shopify', 'Canva']
  }
];

const Skills = ({ isMagnified = false }) => {
  return (
    <section id={isMagnified ? undefined : "skills"} className="py-32 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-7xl md:text-9xl font-bold text-secondary uppercase tracking-tighter mix-blend-color-burn">
            Tech Arsenal
          </h2>
        </motion.div>

        <div className="flex flex-col gap-16">
          {skillsData.map((skillGroup, groupIndex) => (
            <div key={skillGroup.category} className="border-t-4 border-secondary pt-8 relative">
              <motion.div 
                className="absolute top-0 left-0 w-full h-1 bg-white origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <motion.h3 
                  className="w-full md:w-1/3 text-4xl md:text-5xl font-bold text-secondary uppercase"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  {skillGroup.category}
                </motion.h3>
                
                <div className="w-full md:w-2/3 flex flex-wrap gap-4">
                  {skillGroup.items.map((item, index) => (
                    <motion.div
                      key={item}
                      className="px-6 py-3 bg-secondary text-primary text-2xl font-bold uppercase cursor-crosshair hover:bg-white hover:text-secondary transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: (groupIndex * 0.2) + (index * 0.1) }}
                      whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Decorative circles */}
      <motion.div 
        className="absolute -bottom-20 -right-20 w-96 h-96 border-[40px] border-accent rounded-full opacity-50 mix-blend-multiply pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default Skills;
