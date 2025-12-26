"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./services/users/routes"));
const app = (0, express_1.default)();
const port = 8080;
app.use("/users", routes_1.default);
app.get("/health", (_, res) => {
    return res.status(200).send({ message: "App is active" });
});
app.listen(port, () => {
    console.log(`App is running on port ${port}`);
});
//# sourceMappingURL=index.js.map