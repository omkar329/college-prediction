import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-96 flex items-center justify-center overflow-hidden py-20">
      {/* Content Container with Glassmorphism */}
      <motion.div 
        className="relative z-10 max-w-4xl mx-auto px-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/50">
          {/* Content */}
          <div className="text-center text-white">
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent drop-shadow-2xl"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Find Your Perfect Engineering College
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-8 text-gray-100 drop-shadow-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Predict colleges using your MHT-CET percentile with AI-powered accuracy
            </motion.p>
            <motion.button 
              className="backdrop-blur-md bg-white/20 border border-white/30 hover:bg-white/30 text-white font-semibold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-glow hover:shadow-glow-soft"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              onClick={() => document.getElementById('predictor').scrollIntoView({ behavior: 'smooth' })}
            >
              Start Prediction
            </motion.button>
          </div>
          
          {/* Floating Accent Elements */}
          <motion.div 
            className="absolute -top-4 -left-4 w-8 h-8 bg-accent/30 rounded-full blur-sm"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          ></motion.div>
          <motion.div 
            className="absolute -bottom-4 -right-4 w-6 h-6 bg-tertiary/30 rounded-full blur-sm"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          ></motion.div>
        </div>
      </motion.div>
      
      {/* Background Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-tertiary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </section>
  );
};

export default Hero;