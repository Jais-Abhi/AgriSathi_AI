import express from "express";
import dotenv from "dotenv";
import { generateFarmingPrediction } from "../controller/farming.controller.js";


dotenv.config();
const farmingRouter = express.Router();

farmingRouter.post("/predict",generateFarmingPrediction )

export default farmingRouter;