import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container">

        <Link className="navbar-brand text-white fw-bold" to="/">
          🚀 JobHub
        </Link>

        <div className="navbar-nav ms-auto d-flex flex-row gap-3">

          <Link className="nav-link text-white" to="/">
            Home
          </Link>

          <Link className="nav-link text-white" to="/jobs">
            Jobs
          </Link>

          <Link className="nav-link text-white" to="/post-job">
            Post Job
          </Link>

          <Link className="nav-link text-white" to="/login">
            Login
          </Link>

          <Link className="btn btn-light rounded-pill px-3" to="/register">
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;