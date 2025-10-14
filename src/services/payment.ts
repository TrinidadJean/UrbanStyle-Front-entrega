import api from "./api";

export async function createCheckoutSession(cartItems: any[]) {
  const res = await api.post("/api/payments/create-checkout-session", { cartItems });
  return res.data;
}
