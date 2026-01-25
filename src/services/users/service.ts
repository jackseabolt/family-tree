import bcrypt from "bcrypt";
import { User } from "../../models/user";

/**
 * Creates a user
 */
export async function createUser({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  if (!username) {
    throw new Error("No username provided");
  }

  if (!password) {
    throw new Error("No password provided");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await User.create({
    username,
    password: hashedPassword,
  });
}
