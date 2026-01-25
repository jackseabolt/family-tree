"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
/**
 * Connects the application to MongoDB
 */
async function connectDB(uri) {
    if (!uri) {
        throw new Error("No URI provided");
    }
    await mongoose_1.default.connect(uri);
}
//# sourceMappingURL=db.js.map