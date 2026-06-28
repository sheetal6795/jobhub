import { Link } from "react-router-dom";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <span className="hero-tag">
              🚀 Find Your Dream Career
            </span>

            <h1 className="hero-title">
              Discover Your Next
              <br />
              Dream Job
            </h1>

            <p className="hero-text">
              Explore thousands of job opportunities from top companies.
              Build your future with JobHub.
            </p>
            <div
  style={{
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
  }}
>
  <input
    type="text"
    placeholder="Search jobs..."
    style={{
      width: "350px",
      padding: "15px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      fontSize: "16px",
    }}
  />

  <button
    style={{
      background: "#4f46e5",
      color: "white",
      border: "none",
      padding: "15px 25px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Search
  </button>
</div>

            <div className="hero-buttons">

              <Link to="/jobs" className="btn btn-primary btn-lg me-3">
                Explore Jobs
              </Link>

              <Link to="/post-job" className="btn btn-outline-dark btn-lg">
                Post a Job
              </Link>

            </div>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700"
              className="img-fluid hero-image"
              alt="Team working together"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;