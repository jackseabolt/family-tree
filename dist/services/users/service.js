"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_1 = require("../../models/user");
/**
 * Creates a user
 */
async function createUser({ username, password, }) {
    if (!username) {
        throw new Error("No username provided");
    }
    if (!password) {
        throw new Error("No password provided");
    }
    const hashedPassword = await bcrypt_1.default.hash(password, 12);
    await user_1.User.create({
        username,
        password: hashedPassword,
    });
}
//# sourceMappingURL=service.js.map