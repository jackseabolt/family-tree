import express from "express";
import * as controller from "./controller";

/**
 * File contains routes associated with user objects
 * Note, this is not the same as auth
 */

const userRouter = express.Router();

userRouter.post("", controller.postUser);

export default userRouter;
