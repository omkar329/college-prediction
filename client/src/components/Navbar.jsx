import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      className="fixed top-0 w-full backdrop-blur-xl bg-white/10 border-b border-white/20 z-50 shadow-lg shadow-black/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.h1 
          className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent drop-shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          MHT-CET Predictor
        </motion.h1>
        <div className="hidden md:flex space-x-8">
          <motion.a 
            href="#predictor" 
            className="text-white hover:text-accent transition-all duration-300 font-medium relative group"
            whileHover={{ scale: 1.05 }}
          >
            Predictor
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
          <motion.a 
            href="#about" 
            className="text-white hover:text-accent transition-all duration-300 font-medium relative group"
            whileHover={{ scale: 1.05 }}
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
          <motion.a 
            href="#faq" 
            className="text-white hover:text-accent transition-all duration-300 font-medium relative group"
            whileHover={{ scale: 1.05 }}
          >
            FAQ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button className="text-white hover:text-accent transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;