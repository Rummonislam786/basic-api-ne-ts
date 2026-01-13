import express from "express";
import bodyParser from "body-parser";
import { getUsers } from "./controllers/controls.js";
import usersRouter from "./routes/users.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PC_PORT;

app.use(express.json());

app.use(bodyParser.json());
app.use("/users", usersRouter);

app.get("/", async (req, res) => {
  res.send("API is running...");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
