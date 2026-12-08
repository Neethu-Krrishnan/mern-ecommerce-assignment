
import { useEffect, useState } from "react";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";

function Products() {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get("/products");
                setProducts(response.data);
            } catch (err) {
                console.log("Product Error:", err.response?.data || err.message);
                setError("Failed to load products");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (loading) {
        return <h4 className="text-center mt-5">Loading products...</h4>;
    }

    if (error) {
        return <h4 className="text-center mt-5 text-danger">{error}</h4>;
    }

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Our Products</h2>

            <div className="row">
                {filteredProducts.length === 0 ? (
                    <p className="text-center">
                        {searchQuery
                            ? `No products found for "${searchQuery}"`
                            : "No products available."}
                    </p>
                ) : (
                    filteredProducts.map((product) => (
                        <div className="col-md-4 mb-4" key={product._id}>
                            <div className="card h-100 shadow-sm"
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                    navigate(`/category/${encodeURIComponent(product.category)}`)
                                }>




                                <img
                                    src={
                                        product.image?.startsWith("/product-images/")
                                            ? `https://mern-ecommerce-assignment.onrender.com${product.image}`
                                            : product.image || "https://placehold.co/300x200"
                                    }
                                    className="card-img-top"
                                    alt={product.name}
                                    style={{
                                        width: "100%",
                                        height: "200px",
                                        objectFit: "contain",
                                        padding: "10px"
                                    }}
                                />



                                <div className="card-body">
                                    <h5>{product.name}</h5>
                                    <p>{product.description}</p>
                                    <h5>₹{product.price}</h5>



                                    {cartItems.some((item) => item.id === product._id) ? (
                                        <button className="btn btn-success w-100" disabled>
                                            <i className="bi bi-check-circle"></i> Added to Cart ✓
                                        </button>
                                    ) : (
                                        <button
                                            className="btn btn-primary w-100"

                                            onClick={(e) => {
                                                e.stopPropagation();

                                                dispatch(
                                                    addToCart({
                                                        id: product._id,
                                                        name: product.name,
                                                        price: product.price,
                                                        image: product.image
                                                    })
                                                );
                                            }}

                                        >
                                            Add to Cart
                                        </button>
                                    )}

                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Products;
