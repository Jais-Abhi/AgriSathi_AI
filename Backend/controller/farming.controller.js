const generateFarmingPredictionController = (req, res) => {
  // Extract input data from the request body

  const { crop, season, problem,state, soilType, irrigationMethod } = req.body;
  console.log(crop,season,problem,state,soilType,irrigationMethod);

}

export { generateFarmingPredictionController };