
function Home() {
  return (
    <div className="container mt-5">
      <div className="p-5 text-center bg-light rounded">
        <h1 className="display-4 fw-bold">
          Welcome to Insta Shop
        </h1>

        <p className="lead">
          Discover amazing products at the best prices.
        </p>

        <a href="/products" className="btn btn-primary btn-lg">
          Shop Now
        </a>
      </div>

      <h2 className="text-center mt-5 mb-4">
        Why Choose Insta Shop?
      </h2>

      <div className="row text-center">
        <div className="col-md-4 mb-3">
          <h4>Quality Products</h4>
          <p>Find quality products at affordable prices.</p>
        </div>

        <div className="col-md-4 mb-3">
          <h4>Secure Shopping</h4>
          <p>Enjoy a simple and secure shopping experience.</p>
        </div>

        <div className="col-md-4 mb-3">
          <h4>Fast Delivery</h4>
          <p>Get your favourite products delivered to you.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
