import api from "./api";
import { CreatePaymentResponse } from "./product.types";

export async function createCheckoutSession(
  cartItems: { product_id: number; quantity: number }[]
): Promise<CreatePaymentResponse> {
  const res = await api.post<CreatePaymentResponse>(
    "/api/payments/create-checkout-session",
    { cartItems }
  );
  return res.data;
}
