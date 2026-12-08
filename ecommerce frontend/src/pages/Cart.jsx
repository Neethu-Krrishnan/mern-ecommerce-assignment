
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/slices/cartSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {
    const navigate = useNavigate();
const [loading, setLoading] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
const handlePlaceOrder = async () => {
  try {
    setLoading(true);

    const orderData = {
      products: cartItems.map((item) => ({
        product: item.id,
        quantity: item.quantity
      })),
      totalAmount: totalAmount
    };

    await API.post("/orders", orderData);

    dispatch(clearCart());
    alert("Order placed successfully!");
    navigate("/products");

  } catch (error) {
    alert(error.response?.data?.message || "Failed to place order");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="card p-4 text-center">
          <h5>Your cart is empty!</h5>
          <p>Add some products to your cart.</p>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="card mb-3 p-3" key={item.id}>
              <div className="row align-items-center">
                <div className="col-md-3">
                  <img
                    src={item.image || "https://placehold.co/300x200"}
                    alt={item.name}
                    className="img-fluid"
                  />
                </div>

                <div className="col-md-6">
                  <h5>{item.name}</h5>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>
                </div>

                <div className="col-md-3">
                  <button
                    className="btn btn-danger"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="text-end mt-4">
            <h4>Total: ₹{totalAmount}</h4>

            <button
              className="btn btn-warning me-2"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
            <button
  className="btn btn-success"
  onClick={handlePlaceOrder}
  disabled={loading}
>
  {loading ? "Placing Order..." : "Place Order"}
</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
