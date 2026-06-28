function FeaturedJobs() {
  const jobs = [
    {
      title: "Java Full Stack Developer",
      company: "Infosys",
      location: "Bengaluru",
      salary: "₹8 LPA",
    },
    {
      title: "React Developer",
      company: "Google",
      location: "Hyderabad",
      salary: "₹18 LPA",
    },
    {
      title: "Backend Developer",
      company: "Microsoft",
      location: "Noida",
      salary: "₹20 LPA",
    },
  ];

  return (
    <section className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">Featured Jobs</h2>
      </div>

      <div className="row">

        {jobs.map((job, index) => (
          <div className="col-lg-4 mb-4" key={index}>

            <div className="card shadow border-0 h-100">

              <div className="card-body">

                <h4>{job.title}</h4>

                <h6 className="text-primary">
                  {job.company}
                </h6>

                <p>📍 {job.location}</p>

                <p>💰 {job.salary}</p>

                <button className="btn btn-primary w-100">
                  Apply Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FeaturedJobs;