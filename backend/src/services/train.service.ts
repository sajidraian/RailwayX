interface Train {
  id: string;
  name: string;
  number: string;
}

const trains: Train[] = [
  {
    id: "train-001",
    name: "Subarna Express",
    number: "701",
  },
  {
    id: "train-002",
    name: "Sundarban Express",
    number: "726",
  },
];

export const getAllTrains = (): Train[] => {
  return trains;
};