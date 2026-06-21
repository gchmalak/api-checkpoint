import axios from "axios";

// Pre-configured axios instance with the base API URL
export const apiConfig = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});
