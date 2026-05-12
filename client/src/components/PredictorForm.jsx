import { useState } from 'react';
import { motion } from 'framer-motion';
import AutocompleteInput from './AutocompleteInput';

const PredictorForm = ({ onPredict }) => {
  const [formData, setFormData] = useState({
    percentile: '',
    category: '',
    gender: '',
    branch: '',
    homeUniversity: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(formData);
  };

  // Function to get prediction color based on percentile
  const getPredictionColor = (percentile) => {
    const p = parseFloat(percentile);
    if (isNaN(p)) return 'bg-gray-200';
    if (p >= 95) return 'bg-green-200 border-green-300';
    if (p >= 85) return 'bg-blue-200 border-blue-300';
    if (p >= 75) return 'bg-yellow-200 border-yellow-300';
    if (p >= 60) return 'bg-orange-200 border-orange-300';
    return 'bg-red-200 border-red-300';
  };

  const getPredictionText = (percentile) => {
    const p = parseFloat(percentile);
    if (isNaN(p)) return '';
    if (p >= 95) return 'Excellent chances for top colleges';
    if (p >= 85) return 'Good chances for good colleges';
    if (p >= 75) return 'Moderate chances';
    if (p >= 60) return 'Limited options available';
    return 'Very limited options';
  };

  // Sample university suggestions
  const universitySuggestions = [
    'Pune University',
    'Mumbai University',
    'Nagpur University',
    'Aurangabad University',
    'Nashik University',
    'Solapur University',
    'Kolhapur University',
    'Amravati University'
  ];

  return (
    <section id="predictor" className="py-20 bg-violet-100">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-2xl mx-auto bg-violet-100 border border-purple-200 rounded-3xl p-8 md:p-12 shadow-xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center text-purple-900 mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            College Predictor
          </motion.h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <label className="block text-purple-900 mb-2 font-medium">MHT-CET Percentile</label>
                <input
                  type="number"
                  name="percentile"
                  value={formData.percentile}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-violet-100 border border-purple-200 rounded-xl text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 ease-in-out"
                  placeholder="Enter percentile (0-100)"
                  required
                  min="0"
                  max="100"
                />
                {formData.percentile && (
                  <motion.div
                    className={`mt-2 px-3 py-2 rounded-lg border text-sm font-medium text-purple-800 transition-all duration-300 ${getPredictionColor(formData.percentile)}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    {getPredictionText(formData.percentile)}
                  </motion.div>
                )}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <label className="block text-purple-900 mb-2 font-medium">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-violet-100 border border-purple-200 rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 ease-in-out"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="OPEN">OPEN</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="TFWS">TFWS</option>
                </select>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <label className="block text-purple-900 mb-2 font-medium">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-violet-100 border border-purple-200 rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 ease-in-out"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-purple-900 mb-2 font-medium">Preferred Branch</label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-violet-100 border border-purple-200 rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 ease-in-out"
                >
                  <option value="">Any Branch</option>
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                </select>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <AutocompleteInput
                label="Home University (Optional)"
                name="homeUniversity"
                value={formData.homeUniversity}
                onChange={handleChange}
                placeholder="e.g., Pune University"
                suggestions={universitySuggestions}
              />
            </motion.div>
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-300 ease-in-out hover:from-purple-500 hover:to-purple-700 hover:shadow-lg transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Predict Colleges
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default PredictorForm;