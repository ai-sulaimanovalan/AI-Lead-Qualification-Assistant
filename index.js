
require("dotenv").config();

const { Bot } = require("node-telegram-bot-api");
const { saveLead } = require("./storage");
const { analyzeLead } = require("./ai");
const { startRetryWorker } = require("./retry");

const {
  startSession,
  getSession,
  clearSession
} = require("./sessions");

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  throw new Error("Telegram token is missing");
}

const bot = new Bot(token);

// Начало диалога
bot.command("start", async (ctx) => {
  if (ctx.message?.chat.type !== "private") return;

  startSession(ctx.chatId);

  await ctx.reply({
    text: "Здравствуйте! Я AI Lead Qualification Assistant. Как вас зовут?"
  });
});

// Обработка ответов клиента
bot.on("message", async (ctx) => {
  if (ctx.message?.chat.type !== "private") return;

  const chatId = ctx.chatId;
  const text = ctx.message?.text?.trim();

  if (!text) return;

  const session = getSession(chatId);

  if (!session) {
    await ctx.reply({
      text: "Для создания новой заявки отправьте /start"
    });
    return;
  }

  if (session.step === "name") {
    session.name = text;
    session.step = "service";

    await ctx.reply({
      text: `${session.name}, какая услуга вас интересует?`
    });

  } else if (session.step === "service") {
    session.service = text;
    session.step = "budget";

    await ctx.reply({
      text: "Какой бюджет вы планируете выделить?"
    });

  } else if (session.step === "budget") {
    session.budget = text;
    session.step = "deadline";

    await ctx.reply({
      text: "В какие сроки вы хотите запустить проект?"
    });

  } else if (session.step === "deadline") {
    
session.deadline = text;
session.step = "processing";

const lead = {
  chatId: chatId,
  name: session.name,
  service: session.service,
  budget: session.budget,
  deadline: session.deadline
};

let analysis = null;

try {
  analysis = await analyzeLead(lead);

  console.log("Категория:", analysis.category);
  console.log("Причина:", analysis.reason);
  console.log("Рекомендация:", analysis.recommendation);

} catch (error) {
  console.log("Ошибка AI:", error.status || error.name);
}

try {
  saveLead({
    ...lead,
    analysis: analysis,
    analysisStatus: analysis ? "completed" : "failed"
  });
} catch (error) {
  session.step = "deadline";

  await ctx.reply({
    text: "Не удалось сохранить заявку. Пожалуйста, повторите последний ответ."
  });

  return;
}

if (getSession(chatId) === session) {
  clearSession(chatId);
}

const summary = `
Спасибо, ${session.name}!

Ваша заявка успешно принята.

Имя: ${session.name}
Услуга: ${session.service}
Бюджет: ${session.budget}
Сроки: ${session.deadline}
`;

await ctx.reply({ text: summary });
  }
});

// Обработка ошибок
bot.catch((error) => {
  console.error("Telegram error:", error.name);
});

// Запуск бота

async function startBot() {
  await bot.api.getMe();

  console.log("AI Lead Qualification Assistant started!");

  startRetryWorker(bot);

  await bot.startPolling();
}

startBot().catch((error) => {
  console.error("Startup error:", error.name);
});
