
import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setError("");

      await API.post("/auth/register", {
        name,
        email,
        password
      });

      setMessage("Registration Successful!");

      setName("");
      setEmail("");
      setPassword("");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Register</h2>

            {message && (
              <p className="text-success">{message}</p>
            )}

            {error && (
              <p className="text-danger">{error}</p>
            )}

            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
  <label className="form-label">Password</label>

  <div className="position-relative">
    <input
      type={showPassword ? "text" : "password"}
      className="form-control"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      
      required
      style={{ paddingRight: "40px" }}
    />

    <i
      className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
        zIndex: 5
      }}
    ></i>
  </div>
</div>

              <button type="submit" className="btn btn-primary w-100">
  Register
</button>
<p className="text-center mt-3 mb-0">
  Already have an account?{" "}
  <Link to="/login" className="text-decoration-none">
    Login
  </Link>
</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
