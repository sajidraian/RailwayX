
import { Request, Response } from "express";
import { getAllPayments } from "../services/payment.service";

export const getPayments = (_req: Request, res: Response): void => {
  const payments = getAllPayments();

  res.status(200).json({
    success: true,
    message: "Payment list retrieved successfully",
    data: payments,
  });
};
