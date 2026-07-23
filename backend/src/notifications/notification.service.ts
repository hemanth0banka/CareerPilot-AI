export interface NotificationPayload {
  userId: string;
  title: string;
  message: string;
  type: "JOB_MATCH" | "NEW_JOB" | "APPLICATION" | "SYSTEM";
}

export class NotificationService {
  async send(payload: NotificationPayload) {
    // Future Integrations:
    // Email (Nodemailer)
    // Firebase Push Notifications
    // Slack
    // Discord
    // WhatsApp

    console.log("======================================");
    console.log("Notification");
    console.log("User :", payload.userId);
    console.log("Type :", payload.type);
    console.log("Title:", payload.title);
    console.log("Message:", payload.message);
    console.log("======================================");

    return {
      success: true,
    };
  }

  async sendBulk(
    userIds: string[],
    title: string,
    message: string,
    type: NotificationPayload["type"]
  ) {
    const notifications = userIds.map((userId) =>
      this.send({
        userId,
        title,
        message,
        type,
      })
    );

    await Promise.all(notifications);

    return {
      success: true,
      total: userIds.length,
    };
  }
}