import { useEffect, useRef, useState } from "react";

export default function App() {
    const socket = useRef<WebSocket | null>(null);

    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8080");

        socket.current = ws;

        ws.onopen = () => {
            console.log("Connected");
        };

        ws.onmessage = (event) => {
            setMessages((prev) => [...prev, event.data]);
        };

        ws.onclose = () => {
            console.log("Disconnected");
        };

        return () => {
            ws.close();
        };
    }, []);

    function sendPing() {
        socket.current?.send("ping");
    }

    return (
        <div>
            <button onClick={sendPing}>
                Send Ping
            </button>

            {messages.map((msg, index) => (
                <h2 key={index}>{msg}</h2>
            ))}
        </div>
    );
};


