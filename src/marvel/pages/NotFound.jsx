import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section
      className="container-fluid text-center text-light py-5"
      style={{ minHeight: "60vh", background: "#171717" }}
    >
      <p className="display-1 fw-bold text-danger mb-0">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <Link to="/" className="btn btn-danger mt-3">
        Return to Home
      </Link>
    </section>
  );
}
