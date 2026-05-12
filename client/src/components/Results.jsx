import { motion } from 'framer-motion';

const Results = ({ results, loading }) => {
  if (loading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            className="inline-block w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin shadow-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          ></motion.div>
          <motion.p 
            className="text-white text-xl mt-4 drop-shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Predicting your colleges...
          </motion.p>
        </div>
      </section>
    );
  }

  if (!results || results.length === 0) {
    return null;
  }

  const getChanceColor = (chance) => {
    switch (chance) {
      case 'Safe': return 'bg-green-500/80 backdrop-blur-sm border border-green-400/30';
      case 'Moderate': return 'bg-yellow-500/80 backdrop-blur-sm border border-yellow-400/30';
      case 'Dream': return 'bg-red-500/80 backdrop-blur-sm border border-red-400/30';
      default: return 'bg-gray-500/80 backdrop-blur-sm border border-gray-400/30';
    }
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12 drop-shadow-2xl"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Predicted Colleges
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((college, index) => (
            <motion.div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl shadow-black/50 hover:bg-white/15 transition-all duration-300 hover:shadow-glow-soft group"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-300">{college.college}</h3>
              <p className="text-cyan-300 mb-3 font-medium">{college.branch}</p>
              <p className="text-gray-200 mb-4">Cutoff: {college.cutoff}</p>
              <div className={`inline-block px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg ${getChanceColor(college.chance)}`}>
                {college.chance}
              </div>
              
              {/* Subtle glow accent */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/5 to-tertiary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;