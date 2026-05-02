import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import proj1Img from '../assets/Screenshot 2026-04-30 144836.png';
import proj2Img from '../assets/Screenshot 2026-04-30 145755.png';
import proj3Img from '../assets/Screenshot 2026-05-01 100807.png';

const projectsData = [
  {
    id: 1,
    title: 'AI Food Waste Platform',
    category: 'Minimization Platform',
    image: 'bg-zinc-800', 
    imageUrl: proj1Img,
    tech: ['AI', 'React', 'Tailwind'],
    color: 'bg-primary',
    link: 'https://orchids-food-waste-platform.vercel.app/'
  },
  {
    id: 2,
    title: 'Edusaathi 360',
    category: 'Platform for students',
    image: 'bg-zinc-900',
    imageUrl: proj2Img,
    tech: ['Next.js', 'Framer Motion', 'Spotify API'],
    color: 'bg-sky',
    link: 'https://orchids-edusaathi-dashboard.vercel.app/'
  },
  {
    id: 3,
    title: 'Collaboration Platform',
    category: 'Influencers & Brands',
    image: 'bg-zinc-800',
    imageUrl: proj3Img,
    tech: ['React', 'Tailwind', 'Vite'],
    color: 'bg-accent',
    link: 'https://influencer-brand-collaboration-platfrom-782rlgipo.vercel.app'
  }
];


const Projects = ({ isMagnified = false }) => {
  return (
    <section id={isMagnified ? undefined : "projects"} className="py-32 bg-secondary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl sm:text-8xl font-bold text-white uppercase relative">
              Projects
              <span className="absolute -top-4 -left-4 text-3xl text-primary font-bold">01/</span>
            </h2>
          </motion.div>

          <motion.a
            href="https://github.com/Nikhileshap?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-2xl text-primary hover:text-white transition-colors mt-8 md:mt-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            VIEW ARCHIVE
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={28} />
          </motion.a>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projectsData.map((project, index) => (
            <motion.a
              href={project.link || "#"}
              target={project.link ? "_blank" : "_self"}
              rel="noreferrer"
              key={project.id}
              className="group relative cursor-pointer block"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image Container */}
              <div className={`relative h-[400px] w-full ${project.image} overflow-hidden border-4 border-transparent group-hover:border-primary transition-all duration-300`}>

                {project.imageUrl && (
                  <img src={project.imageUrl} alt={project.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 mix-blend-luminosity group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-500" />
                )}

                {/* Overlay effect */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors z-10" />

                {/* Decorative Pattern Placeholder inside image */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center text-white/10 text-9xl font-bold uppercase rotate-[-45deg] scale-150">
                  {project.title}
                </div>

                {/* Tags overlay */}
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-white text-secondary text-lg font-bold uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Hover Reveal Button */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-32 h-32 rounded-full ${project.color} flex items-center justify-center scale-50 group-hover:scale-100 transition-transform duration-500 ease-out`}>
                    <span className="text-secondary text-2xl font-bold uppercase transform -rotate-45 block">View</span>
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="mt-6 flex justify-between items-center">
                <div>
                  <h3 className="text-4xl font-bold text-white uppercase group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-2xl text-gray-400 mt-1">{project.category}</p>
                </div>
                <div className="text-accent text-5xl font-bold opacity-50">
                  0{project.id}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
