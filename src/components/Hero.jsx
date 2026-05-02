import { motion } from 'framer-motion';

const Hero = ({ isMagnified = false }) => {
  return (
    <section id={isMagnified ? undefined : "home"} className="min-h-screen bg-primary flex items-center justify-center relative overflow-hidden pt-20">
      {/* Decorative dripping shapes */}
      <motion.div
        className="absolute top-0 left-[10%] w-32 h-64 bg-accent rounded-b-full mix-blend-multiply"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 0.8 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-0 right-[20%] w-24 h-48 bg-secondary rounded-b-full"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 0.1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-start justify-center h-full">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary mb-2 uppercase tracking-widest flex items-center gap-4">
              <span className="w-12 h-2 bg-secondary inline-block"></span>
              Hello, I am
            </h2>
          </motion.div>

          <motion.h1
            className="text-7xl sm:text-8xl md:text-9xl font-bold text-secondary uppercase leading-none mb-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nikhilesh <br />
            <span className="text-white drop-shadow-md relative inline-block">
              {"</DEVELOPER>"}
              <motion.span
                className="absolute bottom-2 left-0 w-full h-4 bg-accent -z-10"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.8 }}
              ></motion.span>
            </span>
          </motion.h1>

          <motion.p
            className="text-2xl sm:text-3xl text-secondary max-w-2xl mb-10 border-l-4 border-accent pl-6 py-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            I build bold, energetic, and highly interactive digital experiences that stand out from the crowd.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-6"
          >
            <a
              href="#projects"
              className="drip-effect inline-block px-12 py-5 bg-secondary text-primary text-3xl font-bold uppercase tracking-wider border-4 border-secondary hover:text-white transition-colors"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="inline-block px-12 py-5 bg-transparent text-secondary text-3xl font-bold uppercase tracking-wider border-4 border-secondary hover:bg-secondary hover:text-primary transition-all"
            >
              Let's Talk
            </a>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-xl text-secondary mb-2 tracking-widest">SCROLL</span>
        <div className="w-1 h-16 bg-secondary relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full bg-white"
            initial={{ height: '0%' }}
            animate={{ height: '100%', top: ['0%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section >
  );
};

export default Hero;
