import pool from "../config/connect.js";

export const getAll = async () => {
  const sql = "SELECT * FROM laboratories";
  const [result] = await pool.execute(sql);
  return result;
};
