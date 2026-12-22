
const sessions = new Map();

function startSession(chatId) {
  const session = {
    step: "name",
    name: null,
    service: null,
    budget: null,
    deadline: null
  };

  sessions.set(chatId, session);

  return session;
}

function getSession(chatId) {
  return sessions.get(chatId);
}

function clearSession(chatId) {
  sessions.delete(chatId);
}

module.exports = {
  startSession,
  getSession,
  clearSession
};
