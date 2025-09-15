import express from "express";
import Connection from "./database/db.js";
import Route from "./rotes/route.js";
import cors from "cors";
import bodyParser from "body-parser";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"]
  },
});

const users = [];

const addUser = (userData, socketId) => {
  console.log("addUser", userData, socketId);
  !users.some((user) => user.sub === userData.sub) &&
    users.push({
      ...userData,
      socketId,
    });

  const user = users.find((user) => user.sub === userData.sub);
  if (user) {
    user.socketId = socketId;
  }

  console.log("USERS", users);
};

const getUser = (userId) => {
  console.log("trying to find the user");
  console.log("userId", userId);
  console.log("users", users);
  return users.find((user) => {
    console.log("current user is", user);
    return user.sub == userId;
  });
};

io.on("connection", (socket) => {
  console.log("new connection", socket.id);

  socket.on("addUsers", (userData) => {
    addUser(userData, socket.id);
    io.emit("getUsers", users);
  });

  socket.on("sendMessage", (data) => {
    console.log("sendMessage", data);
    const user = getUser(data.receiverId);
    io.to(user?.socketId).emit("getMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected", socket.id);
    const index = users.findIndex(user => user.socketId === socket.id);
    if (index !== -1) {
      users.splice(index, 1);
      io.emit("getUsers", users);
    }
  });
});

app.use(cors());
app.use(
  bodyParser.json({
    extended: true,
  })
);
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);
app.use("/", Route);

Connection();

const PORT = 8000;
const SOCKET_PORT = 9000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Socket server is running on port ${PORT}`);
});
