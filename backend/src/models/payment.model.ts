
export interface Payment {
  id: string;
  bookingId: string;
  userId: string;
  amount: number;
  currency: string;
  method: "BKASH" | "NAGAD" | "CARD";
  transactionId: string;
  status: "SUCCESS" | "PENDING" | "FAILED";
  createdAt: string;
}

export const createPaymentModel = (payment: Payment): Payment => {
  return payment;
};
