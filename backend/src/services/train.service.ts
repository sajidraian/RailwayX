
import trainsData from "../data/trains.json";
import { Train, createTrainModel } from "../models/train.model";

const trains: Train[] = trainsData.map((train) =>
  createTrainModel(train)
);

export const getAllTrains = (): Train[] => {
  return trains;
};
