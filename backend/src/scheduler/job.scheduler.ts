import cron from "node-cron";
import { JobSyncService } from "../jobs/services/job-sync.service";

const service = new JobSyncService();

export const startJobScheduler = () => {
  // Every 6 hours
  cron.schedule("0 */6 * * *", async () => {
    console.log("Starting scheduled job sync...");

    try {
      await service.syncJobs();
      console.log("Job sync completed.");
    } catch (err) {
      console.error("Job sync failed:", err);
    }
  });

  console.log("Job Scheduler Started");
};