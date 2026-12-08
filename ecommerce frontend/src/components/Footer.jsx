
import { useState } from "react";

function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <footer className="bg-dark text-white mt-5 pt-4">
      <div className="container">
        <h4 className="text-center mb-3">Contact Us</h4>

        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "500px" }}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <textarea
            className="form-control mb-3"
            rows="3"
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
          />

          <div className="text-center">
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </div>
        </form>

        <hr className="border-secondary mt-4" />

        <p className="text-center mb-0 pb-3">
          © 2026 Insta Shop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
