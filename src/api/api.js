import axios from "axios";

// Base URL of your Rails API
const API = axios.create({
  baseURL: "http://localhost:3000"
});

// Attach token to requests if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export default API;
