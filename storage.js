
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const filePath = path.join(__dirname, "leads.json");

function readLeads() {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const data = fs.readFileSync(filePath, "utf8");

  return JSON.parse(data);
}

function writeLeads(leads) {
  const tempPath = filePath + ".tmp";

  fs.writeFileSync(
    tempPath,
    JSON.stringify(leads, null, 2),
    "utf8"
  );

  fs.renameSync(tempPath, filePath);
}

function saveLead(lead) {
  const leads = readLeads();

  const savedLead = {
    ...lead,
    id: randomUUID(),
    createdAt: new Date().toISOString(),

analysisRetry: lead.analysisStatus === "failed"
  ? {
      status: "pending",
      attempts: 0,
      nextAttemptAt: Date.now() + 30000,
      lastError: null
    }
  : null,


    notification: {
      status: "pending",
      attempts: 0,
      nextAttemptAt: Date.now(),
      lastError: null,
      sentAt: null
    }
  };

  leads.push(savedLead);

  writeLeads(leads);

  return savedLead;
}

function getPendingNotifications() {
  return readLeads().filter(lead =>
    lead.notification?.status === "pending" &&
    lead.notification.nextAttemptAt <= Date.now()
  );
}

function updateNotification(id, changes) {
  const leads = readLeads();

  const lead = leads.find(item => item.id === id);

  if (!lead || !lead.notification) {
    throw new Error("Lead not found");
  }

  lead.notification = {
    ...lead.notification,
    ...changes
  };

  writeLeads(leads);
}


function getPendingAnalyses() {
  return readLeads().filter(lead =>
    lead.analysisStatus === "failed" &&
    lead.analysisRetry?.status === "pending" &&
    lead.analysisRetry.nextAttemptAt <= Date.now()
  );
}

function updateAnalysisRetry(id, changes, analysis = null) {
  const leads = readLeads();

  const lead = leads.find(item => item.id === id);

  if (!lead || !lead.analysisRetry) {
    throw new Error("Lead not found");
  }

  lead.analysisRetry = {
    ...lead.analysisRetry,
    ...changes
  };

  if (analysis !== null) {
    lead.analysis = analysis;
    lead.analysisStatus = "completed";

    if (lead.notification?.status === "sent") {
      lead.notification = {
        status: "pending",
        kind: "analysis_update",
        attempts: 0,
        nextAttemptAt: Date.now(),
        lastError: null,
        previousSentAt: lead.notification.sentAt,
        sentAt: null
      };
    }
  }

  writeLeads(leads);
}

module.exports = {
  saveLead,
  getPendingNotifications,
  updateNotification,
  getPendingAnalyses,
  updateAnalysisRetry
};