import express from "express";
import {
  getUsers,
  getUserByID,
  createUser,
  deleteUser,
  updateUser,
} from "../controllers/controls.js";

const usersRouter = express.Router();

usersRouter.get("/", getUsers);

usersRouter.get("/:id", getUserByID);

usersRouter.post("/", createUser);

usersRouter.delete("/:id", deleteUser);

usersRouter.put("/:id", updateUser);

export default usersRouter;
