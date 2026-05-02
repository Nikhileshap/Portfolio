import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Contact = ({ isMagnified = false }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        e.target.reset();
        // Close modal after 2 seconds on success
        setTimeout(() => {
          setIsFormOpen(false);
          setSubmitStatus(null);
        }, 2500);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={isMagnified ? undefined : "contact"} className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <motion.p
          className="text-3xl font-bold text-accent mb-4 uppercase tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Want to know more?
        </motion.p>
        
        <motion.h2
          className="text-7xl md:text-[10rem] font-bold text-secondary uppercase leading-none mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Contact
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <button 
            onClick={(e) => { e.preventDefault(); setIsFormOpen(true); }}
            className="group relative inline-flex items-center justify-center px-16 py-8 text-4xl font-bold text-white uppercase overflow-hidden"
          >
            {/* Background layers for hover effect */}
            <span className="absolute inset-0 bg-secondary transition-transform duration-300 ease-out group-hover:translate-y-full"></span>
            <span className="absolute inset-0 bg-accent transition-transform duration-300 ease-out -translate-y-full group-hover:translate-y-0"></span>
            
            <span className="relative flex items-center gap-4">
              Say Hello
              <motion.span 
                className="inline-block"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </button>
        </motion.div>

        <div className="mt-20 flex flex-wrap justify-center gap-8">
          {[
            { name: 'LinkedIn', link: 'https://www.linkedin.com/in/nikhilesh-patil/' },
            { name: 'GitHub', link: 'https://github.com/Nikhileshap' },
            { name: 'Instagram', link: 'https://www.instagram.com/_nikkkh_/' },
            { name: 'WhatsApp', link: 'https://wa.link/8933dd' }
          ].map((social, i) => (
            <motion.a
              key={social.name}
              href={social.link}
              className="text-2xl font-bold text-gray-400 hover:text-secondary uppercase transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + (i * 0.1) }}
            >
              {social.name}
            </motion.a>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-white w-full max-w-xl p-6 md:p-10 border-4 border-secondary relative overflow-hidden"
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button 
                onClick={() => { setIsFormOpen(false); setSubmitStatus(null); }}
                className="absolute top-4 right-4 text-secondary hover:text-accent transition-colors hover:rotate-90 duration-300 z-10"
              >
                <X size={32} strokeWidth={3} />
              </button>
              
              <h3 className="text-4xl md:text-5xl font-bold text-secondary uppercase mb-8 relative z-10">Get In Touch</h3>
              
              <form className="flex flex-col gap-5 relative z-10" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-lg font-bold text-secondary uppercase mb-2 tracking-wider">Name</label>
                  <input 
                    name="name"
                    type="text" 
                    required 
                    disabled={isSubmitting || submitStatus === 'success'}
                    className="w-full p-3 bg-gray-100 border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-colors text-lg font-medium disabled:opacity-50" 
                  />
                </div>
                <div>
                  <label className="block text-lg font-bold text-secondary uppercase mb-2 tracking-wider">Email</label>
                  <input 
                    name="email"
                    type="email" 
                    required 
                    disabled={isSubmitting || submitStatus === 'success'}
                    className="w-full p-3 bg-gray-100 border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-colors text-lg font-medium disabled:opacity-50" 
                  />
                </div>
                <div>
                  <label className="block text-lg font-bold text-secondary uppercase mb-2 tracking-wider">Message</label>
                  <textarea 
                    name="message"
                    required 
                    rows="4" 
                    disabled={isSubmitting || submitStatus === 'success'}
                    className="w-full p-3 bg-gray-100 border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-colors text-lg font-medium resize-none disabled:opacity-50"
                  ></textarea>
                </div>
                
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-green-100 text-green-700 font-bold uppercase tracking-wide text-center"
                    >
                      Message Sent Successfully!
                    </motion.div>
                  )}
                  {submitStatus === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-100 text-red-700 font-bold uppercase tracking-wide text-center"
                    >
                      Something went wrong. Please try again.
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit" 
                  disabled={isSubmitting || submitStatus === 'success'}
                  className="mt-2 group relative inline-flex items-center justify-center px-8 py-4 text-2xl font-bold text-white uppercase overflow-hidden w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 bg-secondary transition-transform duration-300 ease-out group-hover:translate-y-full"></span>
                  <span className="absolute inset-0 bg-primary transition-transform duration-300 ease-out -translate-y-full group-hover:translate-y-0"></span>
                  <span className="relative z-10 flex items-center gap-4 text-white">
                    {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Sent!' : 'Send Message'}
                  </span>
                </button>
              </form>
              
              {/* Decorative background shape in modal */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full width dripping shape at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full fill-secondary">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C48.8,36.56,108.68,76.5,170.83,86.64,222.42,95,271.7,70,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Contact;
