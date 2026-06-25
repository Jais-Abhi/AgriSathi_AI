import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  FaArrowLeft,
  FaDownload,
  FaPrint,
  FaShareAlt,
  FaSeedling,
  FaCloud,
  FaBug,
  FaMapMarkerAlt,
  FaLeaf,
  FaTint,
  FaCheckCircle,
  FaLightbulb,
  FaShieldAlt,
  FaTrophy
} from 'react-icons/fa';
import FormCard from '../components/FormCard';

const GenerateReportPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  const handleNewReport = () => {
    setFormData(null);
    setIsGenerating(false);
  };

  const cropDetails = {
    rice: {
      name: 'Rice',
      optimalTemp: '20-30°C',
      waterNeeded: '1000-1500 mm',
      growthPeriod: '120-150 days',
      yield: '4-6 tons/hectare'
    },
    wheat: {
      name: 'Wheat',
      optimalTemp: '15-25°C',
      waterNeeded: '450-650 mm',
      growthPeriod: '120-140 days',
      yield: '3-5 tons/hectare'
    },
    maize: {
      name: 'Maize',
      optimalTemp: '21-27°C',
      waterNeeded: '500-800 mm',
      growthPeriod: '100-130 days',
      yield: '4-8 tons/hectare'
    }
  };

  const getCropDetails = () => {
    return cropDetails[formData?.crop] || {
      name: formData?.crop ? formData.crop.charAt(0).toUpperCase() + formData.crop.slice(1) : 'Crop',
      optimalTemp: '15-30°C',
      waterNeeded: '600-1000 mm',
      growthPeriod: '90-180 days',
      yield: '2-8 tons/hectare'
    };
  };

  const recommendations = {
    "Organic Fertilizer": [
      "Apply 5-10 tons of well-composted farmyard manure per hectare before planting",
      "Use vermicompost to enhance nutrient absorption and soil microbial activity",
      "Implement crop residue composting for sustainable nutrient cycling",
      "Apply bio-fertilizers containing nitrogen-fixing bacteria and phosphate-solubilizing microbes",
      "Consider green manuring by growing legumes during off-season"
    ],
    "Water Saving Tips": [
      "Implement mulching with 5-7 cm organic material to retain soil moisture",
      "Use drip irrigation to reduce water wastage by 40-50%",
      "Schedule watering during early morning (4-7 AM) or late evening (6-9 PM)",
      "Maintain soil moisture between 60-80% field capacity for optimal growth",
      "Install rainwater harvesting systems to supplement irrigation needs"
    ],
    "Pest Management": [
      "Monitor fields regularly for early pest detection and disease symptoms",
      "Use pheromone traps and yellow sticky traps for pest monitoring",
      "Apply neem oil spray for common pests like aphids and mites",
      "Encourage natural predators by planting companion crops",
      "Practice intercropping with trap crops to reduce pest damage"
    ],
    "Sustainable Practices": [
      "Implement crop rotation with legumes to reduce soil degradation",
      "Avoid continuous monoculture to maintain soil health and biodiversity",
      "Use organic mulches to prevent soil erosion and weed growth",
      "Maintain field boundaries with hedgerows to support beneficial insects",
      "Reduce chemical inputs by 30-40% through integrated pest management"
    ],
    "Preventive Measures": [
      "Use disease-resistant varieties suited to your region",
      "Ensure proper field sanitation by removing crop residues",
      "Provide adequate spacing between plants for better air circulation",
      "Avoid over-irrigation to prevent fungal and root diseases",
      "Practice timely weeding to reduce pest and disease incidence"
    ],
    "Expected Benefits": [
      "20-30% increase in crop yield within first season",
      "40% reduction in water usage and irrigation costs",
      "50% reduction in pesticide and chemical fertilizer expenses",
      "Improved soil fertility and structure for long-term sustainability",
      "Better market value for sustainably grown produce"
    ]
  };

  const cropDetails = {
    rice: {
      name: "Rice",
      optimalTemp: "20-30°C",
      waterNeeded: "1000-1500 mm",
      growthPeriod: "120-150 days",
      yield: "4-6 tons/hectare"
    },
    wheat: {
      name: "Wheat",
      optimalTemp: "15-25°C",
      waterNeeded: "450-650 mm",
      growthPeriod: "120-140 days",
      yield: "3-5 tons/hectare"
    },
    maize: {
      name: "Maize",
      optimalTemp: "21-27°C",
      waterNeeded: "500-800 mm",
      growthPeriod: "100-130 days",
      yield: "4-8 tons/hectare"
    },
  };

  const getCropDetails = () => {
    return cropDetails[formData.crop] || {
      name: formData.crop.charAt(0).toUpperCase() + formData.crop.slice(1),
      optimalTemp: "15-30°C",
      waterNeeded: "600-1000 mm",
      growthPeriod: "90-180 days",
      yield: "2-8 tons/hectare"
    };
  };

  const handleDownload = () => {
    console.log("Download report");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    alert("Share functionality coming soon!");
  };

  const generateNewReport = () => {
    navigate('/');
  };

  const crop = getCropDetails();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white">
      {/* Header */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-green-600 hover:text-green-700 font-semibold transition-colors"
            >
              <FaArrowLeft className="mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">AI Farming Report</h1>
            <div className="flex gap-3">
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                <FaDownload /> Download
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <FaPrint /> Print
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm"
              >
                <FaShareAlt /> Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isGenerating ? (
          <div className="bg-white rounded-xl shadow-lg p-16 text-center">
            <div className="animate-spin mb-4">
              <FaSeedling className="text-6xl text-green-600 mx-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Your AI Report</h2>
            <p className="text-gray-600">Analyzing your farming data and creating personalized recommendations...</p>
          </div>
        ) : (
          <>
            {/* Executive Summary */}
            <section className="bg-white rounded-xl shadow-lg p-8 md:p-10 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaTrophy className="text-green-600 mr-3" />
                Executive Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-semibold">Crop</span>
                    <FaSeedling className="text-green-600 text-2xl" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{crop.name}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-semibold">Season</span>
                    <FaCloud className="text-blue-600 text-2xl" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 capitalize">{formData.season}</p>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-semibold">Challenge</span>
                    <FaBug className="text-red-600 text-2xl" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 capitalize">{formData.problem}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Based on your input for growing <strong>{crop.name}</strong> during <strong>{formData.season}</strong> 
                in <strong>{formData.state}</strong>, AgriSathi AI has generated personalized recommendations to help 
                you overcome <strong>{formData.problem}</strong> and maximize your crop yield sustainably.
              </p>
            </section>

            {/* Crop Information */}
            <section className="bg-white rounded-xl shadow-lg p-8 md:p-10 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaLeaf className="text-green-600 mr-3" />
                Crop Information & Guidelines
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Optimal Temperature</p>
                  <p className="text-xl font-bold text-gray-900">{crop.optimalTemp}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Water Required</p>
                  <p className="text-xl font-bold text-gray-900">{crop.waterNeeded}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Growth Period</p>
                  <p className="text-xl font-bold text-gray-900">{crop.growthPeriod}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Expected Yield</p>
                  <p className="text-xl font-bold text-gray-900">{crop.yield}</p>
                </div>
              </div>
            </section>

            {/* Detailed Recommendations */}
            <section className="space-y-6 mb-8">
              {Object.entries(recommendations).map(([category, items], index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 md:p-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    {category === "Organic Fertilizer" && <FaLeaf className="text-green-600 mr-3" />}
                    {category === "Water Saving Tips" && <FaTint className="text-blue-600 mr-3" />}
                    {category === "Pest Management" && <FaBug className="text-red-600 mr-3" />}
                    {category === "Sustainable Practices" && <FaShieldAlt className="text-purple-600 mr-3" />}
                    {category === "Preventive Measures" && <FaLightbulb className="text-yellow-600 mr-3" />}
                    {category === "Expected Benefits" && <FaTrophy className="text-orange-600 mr-3" />}
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <FaCheckCircle className="text-green-600 mr-3 mt-1 flex-shrink-0 text-sm" />
                        <span className="text-gray-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Implementation Timeline */}
            <section className="bg-white rounded-xl shadow-lg p-8 md:p-10 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Implementation Timeline</h2>
              <div className="space-y-4">
                {[
                  { week: "Week 1-2", action: "Soil testing and preparation", details: "Get soil tested, apply initial fertilizer" },
                  { week: "Week 3-4", action: "Field preparation", details: "Clear weeds, level field, create irrigation channels" },
                  { week: "Week 5-8", action: "Planting phase", details: "Use certified seeds, maintain proper spacing" },
                  { week: "Week 9-16", action: "Growth & monitoring", details: "Regular watering, pest monitoring, weed management" },
                  { week: "Week 17-20", action: "Maintenance & care", details: "Nutrient application, disease prevention" },
                  { week: "Week 21+", action: "Harvest preparation", details: "Monitor maturity, prepare harvesting equipment" }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className="bg-gradient-to-br from-green-400 to-green-600 text-white rounded-lg px-4 py-2 flex-shrink-0 font-bold w-24 text-center">
                      {item.week}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.action}</h4>
                      <p className="text-gray-600">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Expert Tips */}
            <section className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl shadow-lg p-8 md:p-10 mb-8 border-l-4 border-green-600">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaLightbulb className="text-yellow-600 mr-3" />
                Expert Tips for Success
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Start small - Test recommendations on a portion of your field first",
                  "Keep records - Track your practices and results for future reference",
                  "Monitor weather - Adjust your schedule based on local weather patterns",
                  "Community support - Connect with other farmers for shared experiences",
                  "Regular inspection - Visit your fields daily to catch issues early",
                  "Invest wisely - Use your budget on the highest-impact practices first"
                ].map((tip, index) => (
                  <div key={index} className="flex gap-3">
                    <FaCheckCircle className="text-green-600 text-2xl flex-shrink-0" />
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl shadow-lg p-8 md:p-10 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farming?</h2>
              <p className="text-green-50 mb-6 text-lg">
                Save this report and follow the recommendations to see visible improvements in your crop yield and farm health.
              </p>
              <button
                onClick={generateNewReport}
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Generate Another Report
              </button>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default GenerateReportPage;
