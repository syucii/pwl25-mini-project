import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import eventRoutes from "./routes/eventRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(logger);
app.use(morgan("dev"));

app.get("/", (req, res) => res.json({ status: "ok", message: "Event Management API" }));
app.use("/events", eventRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
