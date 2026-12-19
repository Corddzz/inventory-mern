import { api } from "../api/axios";

export const fetchLaboratories = async () => {
  try {
    const { data } = await api.get("/laboratories");
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching Laboratory Details:", error);
    throw error;
  }
};
