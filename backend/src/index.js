import express from "express";
import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import adminRoutes from "./routes/admin.route.js";
import songRoutes from "./routes/song.rooute.js";
import statRoutes from "./routes/stats.route.js";
import albumRoutes from "./routes/album.route.js";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import { clerkMiddleware } from "@clerk/express";
import  fileUpload from "express-fileupload";
import path from 'path'
import cors from 'cors'
import { createServer } from "http";

import { fileURLToPath } from "url";
import { initSocket } from "./lib/socket.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
dotenv.config();
const PORT = process.env.PORT;

const server=createServer(app)

initSocket(server)
app.use(cors())
app.use(express.json());
app.use(clerkMiddleware());
app.use(
  fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 },
    useTempFiles: true,
    tempFileDir: path.join(__dirname, "tmp"),
    createParentPath: true,
  })
);

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/stats", statRoutes);
app.use('/api/albums',albumRoutes)
app.use((err, req, res, next) => {
  
  res.status(500).json({message: 'Internal server Error'})
})

server.listen(PORT, () => {
  connectDB();
  console.log(`running on http://localhost:` + PORT);
});
