
const { analyzeLead } = require("./ai");

async function testAI() {
  try {
    const lead = {
      service: "Автоматизация бизнеса",
      budget: "2000 евро",
      deadline: "2 недели"
    };

    const result = await analyzeLead(lead);

    console.log("Категория:", result.category);
    console.log("Причина:", result.reason);
    console.log("Рекомендация:", result.recommendation);

  } catch (error) {
    console.log("Ошибка API:", error.status || error.name);
  }
}

testAI();
