import axios from "axios";

const isProduction = process.env.NODE_ENV === "production";

const api = axios.create({
  baseURL: isProduction
    ? "https://seu-backend.onrender.com" 
    : "http://localhost:8000", 
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
