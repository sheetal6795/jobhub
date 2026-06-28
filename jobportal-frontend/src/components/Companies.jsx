import google from "../assets/companies/Google_2026_logo.svg";
import microsoft from "../assets/companies/Microsoft_logo_(2012).svg";
import amazon from "../assets/companies/Amazon.com_Logo.png";
import infosys from "../assets/companies/infosys.png";
import tcs from "../assets/companies/tcs.png";
import wipro from "../assets/companies/wipro.png";

function Companies() {
  return (
    <section
      style={{
        padding: "60px 20px",
        textAlign: "center",
        background: "#ffffff",
      }}
    >
      <h2>Trusted by Top Companies</h2>

      <p style={{ color: "#666", marginBottom: "40px" }}>
        We partner with the world's leading companies to help you find your
        dream job.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <a
          href="https://careers.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={google} alt="Google" style={logoStyle} />
        </a>

        <a
          href="https://careers.microsoft.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={microsoft} alt="Microsoft" style={logoStyle} />
        </a>

        <a
          href="https://www.amazon.jobs"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={amazon} alt="Amazon" style={logoStyle} />
        </a>

        <a
          href="https://career.infosys.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={infosys} alt="Infosys" style={logoStyle} />
        </a>

        <a
          href="https://www.tcs.com/careers"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={tcs} alt="TCS" style={logoStyle} />
        </a>

        <a
          href="https://careers.wipro.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={wipro} alt="Wipro" style={logoStyle} />
        </a>
      </div>
    </section>
  );
}

const logoStyle = {
  width: "120px",
  height: "60px",
  objectFit: "contain",
  padding: "15px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  cursor: "pointer",
  transition: "transform 0.3s ease",
};

export default Companies;