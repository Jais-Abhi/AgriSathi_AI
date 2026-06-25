import React from 'react';
import { useNavigate } from 'react-router';
import HeroSection from '../components/HeroSection';
import { FaLeaf, FaCloud, FaSeedling } from 'react-icons/fa';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white">
      <HeroSection />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-600">
              Sustainable Farming Intelligence
            </p>
            <h2 className="mt-6 text-3xl sm:text-4xl font-bold text-gray-900">
              Smart, actionable advice for Indian farmers.
            </h2>
            <p className="mt-6 text-gray-600 leading-8 text-lg">
              AgriSathi AI turns crop, season, and soil information into clear farming recommendations.
              Discover eco-friendly practices, pest controls, and water-saving tips designed for local conditions.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/generate-report')}
                className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-green-700 transition-colors"
              >
                Generate Farming Report
              </button>
              <button
                onClick={() => navigate('/features')}
                className="inline-flex items-center justify-center border border-green-600 text-green-700 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors"
              >
                Explore Features
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            {[
              {
                icon: <FaLeaf className="text-white text-2xl" />,
                title: 'Eco-friendly advice',
                text: 'Optimize crop health with sustainable recommendations and reduce chemical use.'
              },
              {
                icon: <FaCloud className="text-white text-2xl" />,
                title: 'Season-aware guidance',
                text: 'Get advice tailored to Kharif, Rabi, Zaid, and local weather cycles.'
              },
              {
                icon: <FaSeedling className="text-white text-2xl" />,
                title: 'Crop-specific support',
                text: 'From rice to vegetables, understand the exact needs of your farm.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="rounded-3xl border border-green-100 p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose AgriSathi AI?</h3>
              <p className="text-gray-600 leading-7">
                Practical guidance for real farmers. We focus on water conservation, soil health, and maximizing yield without extra complexity.
              </p>
            </div>
            <div className="rounded-3xl border border-green-100 p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by growers</h3>
              <p className="text-gray-600 leading-7">
                Built for Indian agriculture with state-specific suggestions and crop-aware support for large and small farms.
              </p>
            </div>
            <div className="rounded-3xl border border-green-100 p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fast setup</h3>
              <p className="text-gray-600 leading-7">
                Enter a few simple farming details and receive tailored AI recommendations instantly on the report page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
