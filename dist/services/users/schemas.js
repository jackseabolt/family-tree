"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUserSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.postUserSchema = zod_1.default.object({
    body: zod_1.default.object({
        username: zod_1.default.string(),
        password: zod_1.default.string().min(8),
    }),
});
//# sourceMappingURL=schemas.js.map