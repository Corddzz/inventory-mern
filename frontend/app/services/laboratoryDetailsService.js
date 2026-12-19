import { api } from "../api/axios";
const API_URL = "https://jsonplaceholder.typicode.com";

export const fetchLaboratoryDetailId = async (id) => {
  try {
    const data = await api.get("/laboratories");
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching Laboratory Details:", error);
    throw error;
  }
};
