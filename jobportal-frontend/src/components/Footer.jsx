import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "#111827",
        color: "white",
        padding: "50px 10%",
        marginTop: "60px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        {/* Logo Section */}
        <div>
          <h2 style={{ color: "#6366f1" }}>🚀 JobHub</h2>
          <p style={{ color: "#d1d5db", maxWidth: "280px" }}>
            Connecting talented people with amazing opportunities.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>

          <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
            <li><Link className="footer-link" to="/">Home</Link></li>
            <li><Link className="footer-link" to="/jobs">Jobs</Link></li>
            <li><Link className="footer-link" to="/post-job">Post Job</Link></li>
            <li><Link className="footer-link" to="/login">Login</Link></li>
            <li><Link className="footer-link" to="/register">Register</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact</h3>

          <p>📧 support@jobhub.com</p>
          <p>📍 Hyderabad, Telangana, India</p>
          
        </div>
      </div>

      <hr
        style={{
          margin: "30px 0",
          border: "1px solid #374151",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#9ca3af",
        }}
      >
        © 2026 JobHub. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;