import type { Request, Response } from "express";
import * as userService from "./service";

export async function postUser(
  req: Request<{ username: string; password: string }>,
  res: Response<{ message: string }>
) {
  try {
    await userService.createUser(req.body);

    return res.status(201).send({ message: "User created" });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).send({ message: error.message });
    }
  }
}
