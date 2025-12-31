// Cart page
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useCart();

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white px-6 py-12 text-gray-800">
      // Page title
      <h1 className="text-4xl font-bold mb-8 text-center">Your Cart</h1>

      {cart.length === 0 ? (
        // Empty cart message
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">

          {/* // List of cart items */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow"
            >
              {/* // Book image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-28 object-cover rounded-lg"
              />

              {/* // Book info */}
              <div className="flex-1 px-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-500">{item.author}</p>
                <p className="font-bold mt-1">${item.price}</p>
              </div>

              {/* // Quantity selector */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, Math.max(item.qty - 1, 1))}
                  className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                  -
                </button>

                <span className="font-semibold">{item.qty}</span>

                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                  +
                </button>
              </div>

              {/* // Remove item button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-6 text-red-600 font-semibold hover:underline"
              >
                {/* Remove */}
              </button>
            </div>
          ))}

          {/* // Total & Checkout */}
          <div className="text-right mt-8">
            <h2 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h2>

            <button
              onClick={() => alert("Thanks for purchasing from us!")}
              className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              Checkout
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
