import { Request, Response } from "express";
import { getAllTrains } from "../services/train.service";

export const getTrains = (_req: Request, res: Response): void => {
  const trains = getAllTrains();

  res.status(200).json({
    success: true,
    message: "Train list retrieved successfully",
    data: trains,
  });
};