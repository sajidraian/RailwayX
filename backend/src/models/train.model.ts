
export interface Train {
  id: string;
  name: string;
  number: string;
  type: string;
  source: string;
  destination: string;
  status: string;
}

export const createTrainModel = (train: Train): Train => {
  return train;
};
