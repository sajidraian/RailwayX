
import paymentsData from "../data/payments.json";
import { Payment, createPaymentModel } from "../models/payment.model";

const payments: Payment[] = paymentsData.map((payment) =>
  createPaymentModel({
    ...payment,
    method: payment.method as Payment["method"],
    status: payment.status as Payment["status"],
  })
);

export const getAllPayments = (): Payment[] => {
  return payments;
};
