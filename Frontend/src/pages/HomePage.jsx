import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FormCard from '../components/FormCard';
import ResultSection from '../components/ResultSection';

const HomePage = () => {
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setShowResults(true);
    // Scroll to results section
    setTimeout(() => {
      const resultsSection = document.getElementById('results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNewSearch = () => {
    setShowResults(false);
    setFormData(null);
    // Scroll to form
    setTimeout(() => {
      const formSection = document.getElementById('form-section');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Form Section */}
      <div id="form-section">
        <FormCard onSubmit={handleFormSubmit} />
      </div>

      {/* Results Section */}
      {showResults && (
        <div id="results-section">
          <ResultSection formData={formData} isVisible={showResults} />

          {/* New Search Button */}
          <div className="text-center pb-12">
            <button
              onClick={handleNewSearch}
              className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors font-medium shadow-md hover:shadow-lg"
            >
              Search Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
