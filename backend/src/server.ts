import dotenv from "dotenv";
dotenv.config();
import companySyncRoutes from "./jobs/company-sync.routes";
import app from "./app";
import authRoutes from "./routes/auth.routes";
import resumeGeneratorRoutes from "./ai/resume-generator.routes";
import applicationRoutes from "./applications/routes/application.routes";
import jobSyncRoutes from "./jobs/routes/job-sync.routes";
import savedJobRoutes from "./saved-jobs/routes/saved-job.routes";
import { loggerMiddleware } from "./middleware/logger.middleware";
import semanticMatchingRoutes from "./ai/semantic-matching.routes";
import notificationRoutes from "./notifications/notification.routes";
import interviewPrepRoutes from "./ai/interview-prep.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import { JobScheduler } from "./jobs/scheduler/job.scheduler";
import aiMatchingRoutes from "./ai/ai-matching.routes";
import resumeRoutes from "./resume/resume.routes";
import atsScoreRoutes from "./ai/ats-score.routes";
import resumeManagementRoutes from "./ai/resume-management.routes";
import coverLetterRoutes from "./ai/cover-letter.routes";

const PORT = process.env.PORT || 5000;

app.use(loggerMiddleware);
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/jobs", jobSyncRoutes);
app.use("/api/saved-jobs", savedJobRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/companies", companySyncRoutes);
app.use("/api/ai/matches", aiMatchingRoutes);
app.use("/api/ai/ats-score", atsScoreRoutes);
app.use("/api/resume", resumeGeneratorRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/resume", resumeManagementRoutes);
app.use("/api/cover-letter", coverLetterRoutes);
app.use("/api/ai/semantic-matching", semanticMatchingRoutes);
app.use("/api/ai/interview-prep", interviewPrepRoutes);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);

  JobScheduler.start();
});
