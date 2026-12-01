
import trainsData from "../data/trains.json";

interface Train {
  id: string;
  name: string;
  number: string;
  type: string;
  source: string;
  destination: string;
  status: string;
}

const trains: Train[] = trainsData;

export const getAllTrains = (): Train[] => {
  return trains;
};
