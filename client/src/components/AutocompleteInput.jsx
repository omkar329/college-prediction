import { useRef } from 'react';

const AutocompleteInput = ({ label, name, value, onChange, placeholder, suggestions = [], required = false }) => {
  const inputRef = useRef(null);

  const getGhostText = () => {
    if (value && suggestions.length > 0) {
      const match = suggestions.find(suggestion =>
        suggestion.toLowerCase().startsWith(value.toLowerCase())
      );
      return match ? match.slice(value.length) : '';
    }
    return '';
  };

  const ghostText = getGhostText();

  const handleInputChange = (e) => {
    onChange(e);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab' && ghostText) {
      e.preventDefault();
      onChange({ target: { name, value: value + ghostText } });
    }
  };

  return (
    <div>
      <label className="block text-purple-900 mb-2 font-medium">{label}</label>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          name={name}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="w-full px-4 py-3 bg-violet-100 border border-purple-200 rounded-xl text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 ease-in-out"
          placeholder={placeholder}
          required={required}
        />
        {ghostText && (
          <span className="absolute left-4 top-3 text-gray-400 pointer-events-none select-none">
            {value}
            <span className="text-gray-400">{ghostText}</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default AutocompleteInput;