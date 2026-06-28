import axios from "axios";

const API = "http://localhost:8081/api/jobs";

export const getJobs = () => axios.get(API);

export const addJob = (job) => axios.post(API, job);