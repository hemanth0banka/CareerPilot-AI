import cron from "node-cron";
import { JobService } from "../services/job.service";

export class JobScheduler {
  private static running = false;

  static start() {
    console.log("✅ Job Scheduler Started");

    // Run every 15 minutes
    cron.schedule("*/15 * * * *", async () => {
      if (this.running) {
        console.log("⚠ Previous sync still running...");
        return;
      }

      this.running = true;

      console.log("\n========================================");
      console.log("🚀 CareerPilot Job Sync Started");
      console.log("Time:", new Date().toLocaleString());
      console.log("========================================");

      try {
        const service = new JobService();

        const result = await service.syncAllJobs();

        console.table(
          result.result.map((r) => ({
            Company: r.company,
            Provider: r.provider,
            Jobs: r.jobs,
            Status: r.status,
          }))
        );

        console.log("\n========================================");
        console.log(`Companies : ${result.totalCompanies}`);
        console.log(`Jobs Synced : ${result.totalJobs}`);
        console.log("========================================\n");
      } catch (err) {
        console.error(err);
      }

      this.running = false;
    });
  }
}