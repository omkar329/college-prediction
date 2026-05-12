import { useState } from 'react';
import AutocompleteInput from './AutocompleteInput';

const PredictionComponent = () => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle prediction logic here
    console.log('Prediction for:', inputValue);
  };

  // Sample suggestions for demonstration
  const suggestions = [
    'Pune University',
    'Mumbai University',
    'Nagpur University',
    'Aurangabad University',
    'Nashik University'
  ];

  return (
    <div className="min-h-screen bg-violet-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-violet-100 rounded-2xl shadow-lg p-6 transition-all duration-300 ease-in-out">
        <h2 className="text-2xl font-bold text-purple-900 text-center mb-6">
          AI College Predictor
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <AutocompleteInput
            label="Home University"
            name="homeUniversity"
            value={inputValue}
            onChange={handleChange}
            placeholder="Start typing university name..."
            suggestions={suggestions}
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 ease-in-out hover:from-purple-500 hover:to-purple-700 hover:shadow-lg transform hover:scale-105"
          >
            Get Prediction
          </button>
        </form>
      </div>
    </div>
  );
};

export default PredictionComponent;