import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const EducationDetails = () => {
  const navigate = useNavigate();

  const educationData = [
    {
      title: "BSC Computer Science",
      institution: "Pillai HOC College OF Arts, Science And Commerce",
      location: "Rasayani",
      year: "2023 - 2026",
      result: "CGPA: 9.1",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "bg-primary"
    },
    {
      title: "12th (HSC)",
      institution: "RCF College, Alibag",
      location: "Alibag",
      year: "2021 - 2023",
      result: "Result: 59.33%",
      icon: <Award className="w-8 h-8" />,
      color: "bg-accent"
    },
    {
      title: "10th (SSC)",
      institution: "David English Medium School",
      location: "Chondhi, Alibag",
      year: "2021",
      result: "Result: 80.8%",
      icon: <Calendar className="w-8 h-8" />,
      color: "bg-sky"
    }
  ];

  return (
    <div className="min-h-screen bg-secondary text-white py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <motion.button
        onClick={() => navigate('/')}
        className="mb-12 flex items-center gap-2 text-primary hover:text-accent transition-colors group"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
        <span className="text-xl font-bold uppercase tracking-widest">Back to Portfolio</span>
      </motion.button>

      <div className="max-w-7xl mx-auto">
        <motion.h1 
          className="text-7xl sm:text-9xl font-bold uppercase mb-20 leading-none"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Academic <br />
          <span className="text-primary" style={{ WebkitTextStroke: '2px #FFD700', WebkitTextFillColor: 'transparent' }}>Journey</span>
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              className="relative p-8 border-4 border-white bg-secondary group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Decorative background number */}
              <div className="absolute -top-10 -right-10 text-[12rem] font-bold text-white opacity-5 select-none pointer-events-none group-hover:opacity-10 transition-opacity">
                {educationData.length - index}
              </div>

              <div className={`${item.color} text-secondary p-4 inline-block mb-6 border-2 border-secondary`}>
                {item.icon}
              </div>

              <h2 className="text-3xl font-bold uppercase mb-4 leading-tight">{item.title}</h2>
              
              <div className="space-y-4 text-gray-400">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg leading-snug">{item.institution}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="text-lg">{item.location}</p>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-sky flex-shrink-0" />
                  <p className="text-lg">{item.year}</p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-800">
                  <p className="text-3xl font-bold text-white uppercase tracking-tighter">
                    {item.result}
                  </p>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 ${item.color} transition-all duration-500 group-hover:w-full`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationDetails;
