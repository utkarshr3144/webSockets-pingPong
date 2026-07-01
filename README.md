# Ping Pong WebSocket

A simple real-time WebSocket application built using **Node.js**, **TypeScript**, **React**, and the **ws** library.

## 🚀 Features

- WebSocket server using `ws`
- React frontend
- Real-time client-server communication
- Sends `"ping"` from the client
- Responds with `"pong"` from the server
- Built with TypeScript

## 📂 Project Structure

```
ping-pong/
├── ws-be/      # Backend (WebSocket Server)
└── ws-fe/      # Frontend (React + Vite)
```

## 🛠️ Tech Stack

### Backend
- Node.js
- TypeScript
- ws

### Frontend
- React
- TypeScript
- Vite

## ⚙️ Installation

### Clone the repository

```bash
git clone git@github.com:utkarshr3144/webSockets-pingPong.git
cd webSockets-pingPong
```

### Backend

```bash
cd ws-be
npm install
npm run dev
```

The server runs on:

```
ws://localhost:8080
```

### Frontend

```bash
cd ../ws-fe
npm install
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

## 🔄 How It Works

1. The React application establishes a WebSocket connection to the backend.
2. Clicking **Send Ping** sends `"ping"` to the server.
3. The server receives the message.
4. If the message is `"ping"`, the server responds with `"pong"`.
5. The frontend displays the response.

##DEMO
<img width="1856" height="1060" alt="image" src="https://github.com/user-attachments/assets/bec3ab8c-2b85-412e-8876-1f374b82aacb" />


## 📄 License

This project is for learning purposes.
