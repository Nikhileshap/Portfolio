const Footer = ({ isMagnified = false }) => {
  return (
    <footer className="bg-secondary text-primary py-12 border-t-8 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-4xl font-bold tracking-widest mb-6 md:mb-0">
            NIK<span className="text-white">.DEV</span>
          </div>

          <div className="text-xl text-gray-400">
            &copy; {new Date().getFullYear()} All Rights Reserved. Built with <span className="text-accent">React & Tailwind</span>.
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-6 md:mt-0 px-6 py-2 border-2 border-primary text-xl font-bold uppercase hover:bg-primary hover:text-secondary transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
