import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const About = ({ isMagnified = false }) => {
  return (
    <section id={isMagnified ? undefined : "about"} className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <motion.div 
            className="w-full md:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Profile Photo */}
            <div className="relative aspect-[3/4] max-w-md mx-auto group">
              {/* Bold background block */}
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 border-4 border-secondary transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
              
              {/* Image container */}
              <div className="absolute inset-0 border-4 border-secondary bg-white overflow-hidden">
                <img 
                  src="/src/assets/1000261325.jpg" 
                  alt="Profile" 
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://via.placeholder.com/600x800?text=Profile+Photo";
                  }}
                />
              </div>
              
              {/* Decorative element */}
              <motion.div 
                className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent rounded-full border-4 border-secondary mix-blend-normal z-10"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-6xl sm:text-7xl font-bold text-secondary uppercase mb-8 relative inline-block">
              About Me
              <span className="absolute -bottom-2 left-0 w-24 h-2 bg-accent"></span>
            </h2>
            
            <div className="space-y-6 text-2xl text-gray-800">
              <p>
                I am a frontend developer with an obsession for <span className="bg-primary px-2 font-bold text-secondary">bold aesthetics</span> and fluid interactions. I don't just build websites; I craft digital experiences that leave a lasting impression.
              </p>
              <p>
                My approach blends clean code with energetic design principles. Whether it's a sleek portfolio or a robust web application, I bring a unique edge that makes your brand unforgettable.
              </p>
              <p className="border-l-4 border-secondary pl-6 italic text-gray-600">
                "Driven by logic, inspired by art."
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-12 items-start sm:items-center">
              <div className="flex gap-8">
                <div className="text-center">
                  <span className="block text-6xl font-bold text-accent">2+</span>
                  <span className="text-xl uppercase tracking-widest text-secondary font-bold">Years Exp.</span>
                </div>
                <div className="text-center">
                  <span className="block text-6xl font-bold text-primary" style={{WebkitTextStroke: '2px #1A1A1A'}}>15+</span>
                  <span className="text-xl uppercase tracking-widest text-secondary font-bold">Projects</span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to="/education" 
                  className="inline-flex items-center gap-3 bg-secondary text-white px-8 py-4 text-xl font-bold uppercase tracking-widest border-4 border-secondary hover:bg-white hover:text-secondary transition-all group"
                >
                  Know More
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            </div>

          </motion.div>


        </div>
      </div>
      
      {/* Background text decoration */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -z-10 w-full overflow-hidden opacity-5 pointer-events-none">
        <h1 className="text-[20rem] font-bold whitespace-nowrap text-secondary">CREATIVE DEV</h1>
      </div>
    </section>
  );
};

export default About;
