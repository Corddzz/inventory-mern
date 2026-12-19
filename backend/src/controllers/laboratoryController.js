import { getAll } from "../models/Laboratory.js";

export const fetchAll = async (req, res) => {
  try {
    const laboratory = await getAll();
    res.status(200).json(laboratory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
