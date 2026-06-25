
import generateReport  from '../../config/generateReport.js';
const generateFarmingPrediction = async (soilType, cropType, weatherConditions) => {
    try {
        const response = await generateReport()
    } catch (error) {
        console.error("Error generating farming prediction:", error);
        throw error;
    }
}