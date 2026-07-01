import { WebSocketServer } from "ws";

const wss = new WebSocketServer({
    port: 8080
});

console.log("Server running on 8080");

wss.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("message", (message) => {
        console.log(message.toString());

        if (message.toString() === "ping") {
            socket.send("pong");
        }
    });

    socket.on("close", () => {
        console.log("Client disconnected");
    });
});
