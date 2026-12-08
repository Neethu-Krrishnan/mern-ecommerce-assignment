
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function CategoryProducts() {
    const { category } = useParams();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedBrand, setSelectedBrand] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get("/products");

                const filtered = response.data.filter(
                    (product) =>
                        product.category?.toLowerCase() ===
                        decodeURIComponent(category).toLowerCase()
                );

                setProducts(filtered);
            } catch (err) {
                setError("Failed to load products");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [category]);

    const brands = [
        ...new Set(products.map((product) => product.brand).filter(Boolean))
    ];

    const filteredProducts = products.filter((product) => {
        const brandMatch =
            selectedBrand === "All" || product.brand === selectedBrand;

        const minMatch =
            minPrice === "" || product.price >= Number(minPrice);

        const maxMatch =
            maxPrice === "" || product.price <= Number(maxPrice);

        return brandMatch && minMatch && maxMatch;
    });

    if (loading) {
        return <h4 className="text-center mt-5">Loading products...</h4>;
    }

    if (error) {
        return <h4 className="text-center mt-5 text-danger">{error}</h4>;
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">{decodeURIComponent(category)}</h2>

            <div className="row">

                {/* LEFT SIDE FILTERS */}
                <div className="col-md-3 mb-4">
                    <div className="card p-3">
                        <h5>Brand</h5>

                        <select
                            className="form-select mb-4"
                            value={selectedBrand}
                            onChange={(e) => setSelectedBrand(e.target.value)}
                        >
                            <option value="All">All Brands</option>

                            {brands.map((brand) => (
                                <option key={brand} value={brand}>
                                    {brand}
                                </option>
                            ))}
                        </select>

                        <h5>Price</h5>

                        <label>Minimum Price</label>
                        <input
                            type="number"
                            className="form-control mb-2"
                            placeholder="Min Price"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />

                        <label>Maximum Price</label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Max Price"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                </div>

                {/* RIGHT SIDE PRODUCTS */}
                <div className="col-md-9">
                    <div className="row">
                        {filteredProducts.length === 0 ? (
                            <p>No products found.</p>
                        ) : (
                            filteredProducts.map((product) => (
                                <div className="col-md-6 col-lg-4 mb-4" key={product._id}>
                                    <div className="card h-100 shadow-sm">
                                        <img
                                            src={
                                                product.image?.startsWith("/product-images/")
                                                    ? `http://localhost:5000${product.image}`
                                                    : product.image || "https://placehold.co/300x200"
                                            }
                                            className="card-img-top"
                                            alt={product.name}
                                        />
                                        style={{
                                            width: "100%",
                                            height: "200px",
                                            objectFit: "contain",
                                            padding: "10px"
                                        }}
                                        <div className="card-body">
                                            <h5>{product.name}</h5>
                                            <p>{product.description}</p>
                                            <h5>₹{product.price}</h5>
                                            <p>Brand: {product.brand}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default CategoryProducts;
