function WhyChooseUs() {
  const features = [
    {
      icon: "💼",
      title: "Verified Jobs",
      description:
        "Browse thousands of genuine job opportunities from trusted companies.",
    },
    {
      icon: "⚡",
      title: "Quick Applications",
      description:
        "Apply to jobs in just one click with a smooth and simple process.",
    },
    {
      icon: "🏆",
      title: "Top Companies",
      description:
        "Connect with leading companies like Google, Microsoft, Amazon, and more.",
    },
  ];

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Why Choose JobHub?</h2>
        <p className="text-muted">
          Everything you need to land your dream job.
        </p>
      </div>

      <div className="row">
        {features.map((feature, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card border-0 shadow-lg h-100 text-center p-4">
              <div style={{ fontSize: "50px" }}>{feature.icon}</div>

              <h4 className="mt-3">{feature.title}</h4>

              <p className="text-muted">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;