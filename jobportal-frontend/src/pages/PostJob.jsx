import { useState } from "react";
import axios from "axios";

function PostJob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !job.title.trim() ||
      !job.company.trim() ||
      !job.location.trim() ||
      !job.salary.trim() ||
      !job.description.trim()
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    axios
      .post("https://jobhub-backend-xmda.onrender.com/api/jobs", job)
      .then(() => {
        alert("🎉 Job Posted Successfully!");

        setJob({
          title: "",
          company: "",
          location: "",
          salary: "",
          description: "",
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong!");
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg border-0 rounded-4">

            <div className="card-header bg-primary text-white text-center py-3">
              <h2 className="mb-0">🚀 Post a New Job</h2>
            </div>

            <div className="card-body p-4">

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Job Title
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={job.title}
                    onChange={handleChange}
                    placeholder="e.g. Java Full Stack Developer"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Company Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="company"
                    value={job.company}
                    onChange={handleChange}
                    placeholder="e.g. Infosys"
                    required
                  />
                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Location
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="location"
                      value={job.location}
                      onChange={handleChange}
                      placeholder="e.g. Bengaluru"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      Salary
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="salary"
                      value={job.salary}
                      onChange={handleChange}
                      placeholder="e.g. ₹8 LPA"
                      required
                    />
                  </div>

                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Job Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="5"
                    name="description"
                    value={job.description}
                    onChange={handleChange}
                    placeholder="Describe the responsibilities, required skills, and qualifications..."
                    required
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                  >
                    Post Job
                  </button>
                </div>

              </form>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default PostJob;