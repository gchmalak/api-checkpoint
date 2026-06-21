import { apiConfig } from "../apiConfig";

// Fetches all users from the API
export async function getUsers() {
  const response = await apiConfig.get(`/users`);
  return response;
}
