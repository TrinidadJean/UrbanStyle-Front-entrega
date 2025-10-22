"use client";

import { useState } from "react";
import { useUser } from "@/services/UserContext";
import { useCart } from "@/components/cartContext";
import { useRouter } from "next/navigation";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import stripePromise from "@/lib/stripe";
import { checkoutCart } from "@/services/cart";

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useUser();
  const { items, totalPrice } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      const data = await checkoutCart();

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("CardElement no encontrado");

      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
        data.client_secret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: user?.username || "",
              email: user?.email || "",
            },
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message || "Error al procesar el pago");
      } else if (paymentIntent?.status === "succeeded") {
        alert("Pago realizado con éxito ✅");
        router.push("/order-confirmation");
      }
    } catch (err: any) {
      setError(err.message || "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto p-6">
      {/* Resumen de productos */}
      <div className="flex-1 bg-white shadow rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-bold mb-4">Resumen de tu pedido</h2>
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b pb-4">
            <img
              src={item.image_url}
              alt={item.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-600">Talla: {item.size}</p>
              <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
            </div>
            <p className="font-semibold">${item.price * item.quantity}</p>
          </div>
        ))}
        <div className="text-right font-bold text-lg mt-4">
          Total: ${totalPrice}
        </div>
      </div>

      {/* Formulario de pago */}
      <form
        onSubmit={handleCheckout}
        className="flex-1 bg-white shadow rounded-lg p-6 space-y-4"
      >
        <h2 className="text-xl font-bold mb-4">Pago con tarjeta</h2>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#000",
                "::placeholder": { color: "#999" },
              },
              invalid: { color: "#fa755a" },
            },
          }}
        />
        {error && <p className="text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
        >
          {loading ? "Procesando..." : "Pagar"}
        </button>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
