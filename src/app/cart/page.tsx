"use client";

import { useCart } from "@/components/cartContext";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { items, removeFromCart, clearCart, totalPrice, updateCartItem } = useCart();
  const [errorMessages, setErrorMessages] = useState<Record<number, string>>({});

  const handleQuantityChange = async (cartItemId: number, value: number) => {
    if (value < 1) return;

    try {
      await updateCartItem(cartItemId, value);
      // Limpiar error de ese item si todo sale bien
      setErrorMessages((prev) => {
        const copy = { ...prev };
        delete copy[cartItemId];
        return copy;
      });
    } catch (err: any) {
      if (err.response?.status === 409) {
        setErrorMessages((prev) => ({
          ...prev,
          [cartItemId]: "❌ No hay suficiente stock para esta prenda.",
        }));
      } else {
        setErrorMessages((prev) => ({
          ...prev,
          [cartItemId]: "❌ Error al actualizar la cantidad.",
        }));
      }
    }
  };

  return (
    <div className="px-6 lg:px-16 py-10">
      <h2 className="text-3xl font-bold mb-6">Tu carrito</h2>

      {items.length === 0 ? (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Tu carrito está vacío</h2>
          <Link href="/products" className="text-blue-600 underline">
            Volver a la tienda
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 border-b pb-4"
            >
              <img
                src={item.image_url}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">Talla: {item.size}</p>
                <p className="text-gray-600">Precio unitario: ${item.price}</p>

                <div className="flex items-center mt-2 gap-2">
                  <label htmlFor={`qty-${item.id}`} className="text-sm">
                    Cantidad:
                  </label>
                  <input
                    id={`qty-${item.id}`}
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item.id, parseInt(e.target.value))
                    }
                    className="w-16 border rounded-lg px-2 py-1 text-center"
                  />
                </div>

                {/* Mensaje de error específico de la prenda */}
                {errorMessages[item.id] && (
                  <p className="text-red-600 text-sm mt-1">{errorMessages[item.id]}</p>
                )}
              </div>

              <div className="flex flex-col items-end gap-2">
                <p className="font-semibold">Subtotal: ${item.price * item.quantity}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={clearCart}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Vaciar carrito
            </button>

            <div className="text-right">
              <p className="text-xl font-semibold">Total: ${totalPrice}</p>
              <Link
                href="/checkout"
                className="mt-2 inline-block px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Ir a pagar
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
