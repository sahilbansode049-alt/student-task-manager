import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000
});

export async function fetchTasks(params = {}) {
  const response = await api.get("/tasks", { params });
  return response.data.data;
}
export async function createTask(payload) {
  const response = await api.post("/tasks", payload);
  return response.data.data;
}
export async function updateTask(id, payload) {
  const response = await api.patch(`/tasks/${id}`, payload);
  return response.data.data;
}
export async function removeTask(id) {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
}
