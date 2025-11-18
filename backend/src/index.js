import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js ";
import authRoutes from "./routes/auth.route.js ";
import adminRoutes from "./routes/admin.route.js ";
import songRoutes from "./routes/songs.route.js";
import albumRoutes from "./routes/album.route.js";
import statRoutes from "./routes/stat.route.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4200;

app.use(express.json());

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/songs", songRoutes);
app.use("/api/v1/albums", albumRoutes);
app.use("/api/v1/stats", statRoutes);

app.listen(PORT, () => {
  console.log(`Server is listening on PORT ${PORT}`);
});
