import { useEffect, useState } from "react";
import { getJobs } from "../services/jobService";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        getJobs()
            .then((res) => setJobs(res.data))
            .catch((err) => console.log(err));
    }, []);

    return (

        <div style={{ padding: "40px" }}>
            <h1>Available Jobs</h1>

            {jobs.map((job) => (

                <div
                    key={job.id}
                    style={{
                        border: "1px solid #ddd",
                        padding: "20px",
                        marginBottom: "20px",
                        borderRadius: "10px"
                    }}
                >
                    <h2>{job.title}</h2>

                    <p><b>Company:</b> {job.company}</p>

                    <p><b>Location:</b> {job.location}</p>

                    <p>{job.description}</p>

                </div>

            ))}

        </div>

    );

}

export default Jobs;