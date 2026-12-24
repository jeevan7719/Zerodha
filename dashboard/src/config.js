export const API_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:3002"
).replace(/\/+$/, "");

export const FRONTEND_URL = (
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000"
).replace(/\/+$/, "");
