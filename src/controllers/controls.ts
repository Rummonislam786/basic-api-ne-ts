import { pool } from "./database.js";
import Express from "express";

export const getUsers = async (req: Express.Request, res: Express.Response) => {
  const [rows] = await pool.query("SELECT * FROM users");
  res.json(rows);
};

export const getUserByID = async (
  req: Express.Request,
  res: Express.Response
) => {
  const { id } = req.params;
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  res.json(rows);
};

export const createUser = async (
  req: Express.Request,
  res: Express.Response
) => {
  const { name, age, email, img, graduation_year } = req.body;
  const [result] = await pool.query(
    "INSERT INTO users (name, age, email, img, graduation_year) VALUES (?, ?, ?, ?, ?)",
    [name, age, email, img, graduation_year]
  );
  res.json({
    message: "inserted",
    user: {
      id: (result as any).insertId,
      name,
      age,
      email,
      img,
      graduation_year,
    },
  });
};

export const deleteUser = async (
  req: Express.Request,
  res: Express.Response
) => {
  const { id } = req.params;
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  if ((rows as any).length === 0) {
    res.json({ message: `User with id ${id} does not exist.` });
  }
  await pool.query("DELETE FROM users WHERE id = ?", [id]);
  res.json({ message: `User with id ${id} deleted.` });
};

export const updateUser = async (
  req: Express.Request,
  res: Express.Response
) => {
  const { id } = req.params;
  const { name, age, email, img, graduation_year } = req.body;
  await pool.query(
    "UPDATE users SET name = ?, age = ?, email = ?, img = ?, graduation_year = ? WHERE id = ?",
    [name, age, email, img, graduation_year, id]
  );
  res.json({
    message: "updated",
    user: { id, name, age, email, img, graduation_year },
  });
};
