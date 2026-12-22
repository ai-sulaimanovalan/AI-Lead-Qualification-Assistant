
const {
  getPendingNotifications,
  updateNotification,
  getPendingAnalyses,
  updateAnalysisRetry
} = require("./storage");

const { notifyManager } = require("./notifications");
const { analyzeLead } = require("./ai");

let isProcessing = false;

async function processPendingNotifications(bot) {
  const leads = getPendingNotifications();

  for (const lead of leads) {
    const attempts = lead.notification.attempts + 1;

    try {
      await notifyManager(bot, lead, lead.analysis);

    } catch (error) {
      const delay = Math.min(
        10000 * 2 ** Math.min(attempts - 1, 5),
        300000
      );

      updateNotification(lead.id, {
        status: "pending",
        attempts: attempts,
        nextAttemptAt: Date.now() + delay,
        lastError: String(error.code || error.name)
      });

      console.log(
        "Notification retry scheduled:",
        delay / 1000,
        "seconds"
      );

      continue;
    }

    updateNotification(lead.id, {
      status: "sent",
      attempts: attempts,
      sentAt: new Date().toISOString(),
      lastError: null,
      nextAttemptAt: null
    });

    console.log("Notification status: SENT");
  }
}

async function processPendingAnalyses() {
  const leads = getPendingAnalyses();

  for (const lead of leads) {
    const attempts = lead.analysisRetry.attempts + 1;

    let analysis;

    try {
      analysis = await analyzeLead(lead);

    } catch (error) {
      const exhausted = attempts >= 3;

      const delay = 30000 * 2 ** attempts;

      updateAnalysisRetry(lead.id, {
        status: exhausted ? "failed" : "pending",
        attempts: attempts,
        nextAttemptAt: exhausted
          ? null
          : Date.now() + delay,
        lastError: String(error.status || error.name)
      });

      console.log(
        exhausted
          ? "AI retry limit reached!"
          : "AI retry scheduled: " + delay / 1000 + " seconds"
      );

      continue;
    }

    updateAnalysisRetry(lead.id, {
      status: "completed",
      attempts: attempts,
      nextAttemptAt: null,
      lastError: null
    }, analysis);

    console.log("AI analysis recovered!");
    console.log("Category:", analysis.category);
  }
}

async function processQueues(bot) {
  if (isProcessing) return;

  isProcessing = true;

  try {
    await processPendingNotifications(bot);
    await processPendingAnalyses();

  } catch (error) {
    console.error("Queue error:", error.name);

  } finally {
    isProcessing = false;
  }
}

function startRetryWorker(bot) {
  console.log("Retry worker started!");

  processQueues(bot);

  return setInterval(() => {
    processQueues(bot);
  }, 5000);
}

module.exports = { startRetryWorker };
