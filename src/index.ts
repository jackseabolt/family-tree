import express from "express";
import type { Request, Response } from "express";
import userRouter from "./services/users/routes";

const app = express();
const port = 8080;

app.use("/users", userRouter);

app.get("/health", (_: Request, res: Response) => {
  return res.status(200).send({ message: "App is active" });
});

app.listen(port, () => {
  console.log("Updated again");
  console.log(`App is running on ${port}`);
});
