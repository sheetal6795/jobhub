import axios from "axios";

const API = "https://jobhub-backend-xmda.onrender.com/api/jobs";

export const getJobs = () => axios.get(API);

export const addJob = (job) => axios.post(API, job);