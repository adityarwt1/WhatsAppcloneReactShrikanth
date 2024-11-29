import { Server } from "socket.io";

const io = new Server(9000, {
  cors: {
    // allow http://127.0.0.1:3000 and locahost:3000
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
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

  console.log("USERS", users);
};

io.on("connection", (socket) => {
  console.log("new connection", socket.id);

  socket.on("addUsers", (userData) => {
    addUser(userData, socket.id);
    io.emit("getUsers", users);
  });
});
