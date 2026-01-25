"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./services/users/routes"));
const db_1 = require("./db");
const environment_1 = __importDefault(require("./environment"));
const app = (0, express_1.default)();
const port = 8080;
// middleware
app.use(express_1.default.json());
// routes
app.use("/users", routes_1.default);
// healthcheck route
app.get("/health", (_, res) => {
    return res.status(200).send({ message: "App is active" });
});
// start up
app.listen(port, async () => {
    try {
        await (0, db_1.connectDB)(environment_1.default.dbUri);
        console.log(`App is running on ${port}`);
    }
    catch (err) {
        console.log("error");
    }
});
//# sourceMappingURL=index.js.map