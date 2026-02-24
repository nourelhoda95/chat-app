"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
const module_1 = require("./module");
const DB_1 = require("./DB");
const socket_io_1 = require("socket.io");
function bootstrap(app, express) {
    app.use(express.json());
    (0, DB_1.connectDB)();
    const httpServer = app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
    const io = new socket_io_1.Server(httpServer);
    io.on("connection", (socket) => {
        console.log(socket.id);
    });
    app.use("/auth", module_1.authRouter);
    app.use("/user", module_1.userRouter);
    app.use("/post", module_1.postRouter);
    app.use("/comment", module_1.commentRouter);
    app.use("/{*dummy}", (req, res, next) => {
        return res.
            status(404).json({ message: "invalid url", success: false });
    });
    app.use((error, req, res, next) => {
        return res.status(error.statusCode || 500)
            .json({ message: error.message, success: false, errorDetails: error.errorDetails,
            stack: error.stack,
        });
    });
}
