import express from "express";
import * as controller from "./controller";
import { validate } from "../../middleware/validate";
import { postUserSchema } from "./schemas";

/**
 * File contains routes associated with user objects
 * Note, this is not the same as sessions
 */

const userRouter = express.Router();

userRouter.post("", validate(postUserSchema), controller.postUser);

export default userRouter;
