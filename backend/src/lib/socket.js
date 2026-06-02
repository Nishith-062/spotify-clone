import { Server } from "socket.io";
import { Message } from "../models/message.model.js";
export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  const userSockets = new Map();
  const userActivity = new Map();

  io.on("connection", (socket) => {
    socket.on("userConnected", (userId) => {
      console.log(socket.id);

      // console.log(userId);

      userSockets.set(userId, socket.id);
      userActivity.set(userId, "Idle");
      // console.log(userSockets);

      io.emit("userConnected", userId);
      io.emit("activity", Array.from(userActivity.entries()));
      socket.emit("users_online", Array.from(userSockets.keys()));
    });

    socket.on("update_activity", ({userId, activity}) => {
        console.log(userId,activity);

      if (activity) {        
        userActivity.set(userId, activity);
      } else {
        userActivity.set(userId, "Idle");
      }

      io.emit("update_activity", Array.from(userActivity.entries()));
    });
    socket.on("send_message", async (data) => {
      const { senderId, reciverId, content } = data;
      // console.log(content);

      try {
        const message = await Message.create({
          senderId: senderId,
          recieverId: reciverId,
          content: content,
        });
        // console.log(message);
        const recieverSocket = userSockets.get(reciverId);
        // console.log(userSockets);

        console.log(recieverSocket);
        if (recieverSocket) {
          io.to(recieverSocket).emit("message_recieved", message);
          // console.log('message sent');
        }
        socket.emit("sent_message", message);
      } catch (error) {
        console.log(error);
      }
    });

    socket.on("disconnect", () => {
      let disconnectedUserId;
      for (const [userId, socketId] of userSockets.entries()) {
        // find disconnected user
        if (socketId === socket.id) {
          disconnectedUserId = userId;
          userSockets.delete(userId);
          userActivity.delete(userId);
          break;
        }
      }
      if (disconnectedUserId) {
        io.emit("user_disconnected", disconnectedUserId);
      }
    });
  });
};
