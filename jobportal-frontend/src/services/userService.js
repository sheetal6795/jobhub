import axios from "axios";

const API_URL = "https://jobhub-backend-xmda.onrender.com/api/users";

export const getUsers = () => {
  return axios.get(API_URL);
};