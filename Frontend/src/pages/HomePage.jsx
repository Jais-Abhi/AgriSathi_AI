import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FormCard from '../components/FormCard';

const HomePage = () => {
  const handleFormSubmit = (data) => {
    // FormCard will handle navigation to the report page
    // This callback is here for any additional local state management if needed
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Form Section */}
      <div id="form-section">
        <FormCard onSubmit={handleFormSubmit} />
      </div>
    </div>
  );
};

export default HomePage;
