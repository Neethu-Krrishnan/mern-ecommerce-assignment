
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import API from "../services/api";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );
  const user = useSelector((state) => state.auth.user);

  const [showLogout, setShowLogout] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    dispatch(logout());
    delete API.defaults.headers.common["Authorization"];
    setShowLogout(false);
    setShowMenu(false);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchText.trim()) return;

    navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
    setShowMenu(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Insta Shop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          aria-expanded={showMenu}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${showMenu ? "show" : ""}`}>
          <form
            className="d-flex mx-lg-auto my-2 my-lg-0"
            onSubmit={handleSearch}
          >
            <input
              type="search"
              className="form-control me-2"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <button type="submit" className="btn btn-outline-light">
              <i className="bi bi-search"></i>
            </button>
          </form>

          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
                onClick={() => setShowMenu(false)}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/products"
                onClick={() => setShowMenu(false)}
              >
                Products
              </Link>
            </li>

            {isAuthenticated && (
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/myorders"
                  onClick={() => setShowMenu(false)}
                >
                  My Orders
                </Link>
              </li>
            )}

            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/login"
                    onClick={() => setShowMenu(false)}
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/register"
                    onClick={() => setShowMenu(false)}
                  >
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item dropdown position-relative">
                <button
                  className="btn btn-outline-light btn-sm mt-1"
                  onClick={() => setShowLogout(!showLogout)}
                >
                  {user?.name || "User"}{" "}
                  <i className="bi bi-chevron-down"></i>
                </button>

                {showLogout && (
                  <div
                    className="dropdown-menu show"
                    style={{ right: 0, left: "auto" }}
                  >
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </li>
            )}

            <li className="nav-item">
              <Link
                className="nav-link position-relative"
                to="/cart"
                onClick={() => setShowMenu(false)}
              >
                <i className="bi bi-cart3"></i> Cart

                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
