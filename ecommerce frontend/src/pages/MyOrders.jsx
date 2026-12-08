
import { useEffect, useState } from "react";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get("/orders/myorders");
        setOrders(response.data);
      } catch (err) {
        setError("Failed to load your orders. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <h4 className="text-center mt-5">Loading orders...</h4>;
  }

  if (error) {
    return <h4 className="text-center mt-5 text-danger">{error}</h4>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <div className="card p-4 text-center">
          <h5>No orders found!</h5>
        </div>
      ) : (
        orders.map((order) => (
          <div className="card mb-4 shadow-sm" key={order._id}>
            <div className="card-body">
              <h5>Order ID: {order._id}</h5>

              <p>
                <strong>Total Amount:</strong> ₹{order.totalAmount}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="badge bg-warning text-dark">
                  {order.status}
                </span>
              </p>

              <p>
                <strong>Order Date:</strong>{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </p>

              <hr />

              <h6>Products</h6>

              {order.products.map((item, index) => (
                <p key={item._id || index}>
                  Product ID: {item.product?._id || item.product} |
                  Quantity: {item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
