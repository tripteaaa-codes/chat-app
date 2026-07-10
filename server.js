// const http = require("http");
// const express = require("express");
// const path = require("path");
// const { Server} = require("socket.io");
// const app = express();
// const server = http.createServer(app);
// const io = new Server(server);

// // Socket.io
// io.on("connection", (socket) => {
//   socket.on("user-message", (message) => {
//     io.emit("message", message);
//   });
// });

// app.use(express.static(path.resolve("./public")));

// app.get("/", (req, res) => {
//     return res.sendFile("/public/index.html");
// });

// // app.use(express.static(path.join(__dirname, "public")));

// // app.get("/", (req, res) => {
// //     res.sendFile(path.join(__dirname, "public", "index.html"));
// // });

// server.listen(9019, () => console.log(`server started st the port 9019`));

const http = require("http");
const express = require("express");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const PORT = process.env.PORT || 8800;

const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.resolve("./public")));
app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));

app.get("/", (req, res) => {
    return res.sendFile(path.join(__dirname, "public", "app.html"));
});

// Socket.IO
io.on("connection", (socket) => {

    console.log("User Connected:", socket.id);

    socket.on("user-message", (message) => {

        io.emit("message", {
            text: message,
            sender: socket.id,
        });

    });

    socket.on("disconnect", () => {
        console.log("User Disconnected:", socket.id);
    });

});

// Start Server
// server.listen(9099, () => {
//     console.log("🚀 Server started at http://localhost:9099");
// });