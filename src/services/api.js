import axios from "axios";

const API = axios.create({
  baseURL: "https://appointment-backend-y2yx.onrender.com/api",
});

export default API;