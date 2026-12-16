import { api } from "../api/axios";

export const fetchComputers = async () => {
  try {
    const { data } = await api.get(`${URL}/computers`);
    return data;
  } catch (error) {
    console.error("Error fetching computers:", error);
    throw error;
  }
};
