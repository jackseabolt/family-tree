import express from "express";
import type { Request, Response } from "express";
import userRouter from "./services/users/routes";
import { connectDB } from "./db";
import env from "./environment";

const app = express();
const port = 8080;

// middleware
app.use(express.json());

// routes
app.use("/users", userRouter);

// healthcheck route
app.get("/health", (_: Request, res: Response) => {
  return res.status(200).send({ message: "App is active" });
});

// start up
app.listen(port, async () => {
  try {
    await connectDB(env.dbUri);
    console.log(`App is running on ${port}`);
  } catch (err) {
    console.log("error");
  }
});
