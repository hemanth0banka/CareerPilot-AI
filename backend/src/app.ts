import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import jobRoutes from "./jobs/routes/job.routes";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.get("/", (_, res) => {
  res.send("CareerPilot API Running 🚀");
});

export default app;