
import farmingAdviceSchema from './farming.report.schema.js';
import generateReport  from '../../config/generateReport.js';
const generateFarmingPrediction = async ({ crop, season, problem,state, soilType, irrigationMethod }) => {
    try {
        const prompt = ``
        const response = await generateReport({prompt,reportSchema: farmingAdviceSchema});
        console.log(response)
        return response;
    } catch (error) {
        console.error("Error generating farming prediction:", error);
        throw error;
    }
}