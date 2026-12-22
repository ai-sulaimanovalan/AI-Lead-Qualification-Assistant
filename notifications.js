
async function notifyManager(bot, lead, analysis) {
  const managerId = Number(process.env.MANAGER_CHAT_ID);

  if (!Number.isSafeInteger(managerId) || managerId <= 0) {
    throw new Error("Manager chat ID is invalid");
  }

  const category = analysis?.category || "UNKNOWN";

  const icons = {
    HOT: "🔴",
    WARM: "🟠",
    COLD: "🔵",
    UNKNOWN: "⚪"
  };
const title = lead.notification?.kind === "analysis_update"
  ? "ОБНОВЛЕНИЕ AI-АНАЛИЗА"
  : "НОВАЯ ЗАЯВКА";
  const message = `
${icons[category] || "⚪"} ${title} — ${category}

👤 Клиент: ${lead.name}
💼 Услуга: ${lead.service}
💰 Бюджет: ${lead.budget}
📅 Сроки: ${lead.deadline}
🆔 Telegram ID: ${lead.chatId}

🧠 Анализ ИИ:
${analysis?.reason || "Анализ недоступен"}

📋 Рекомендация:
${analysis?.recommendation || "Обработать заявку вручную"}
`;

  await bot.api.sendMessage({
    chat_id: managerId,
    text: message
  });

  console.log("Manager notification sent!");
}

module.exports = { notifyManager };
