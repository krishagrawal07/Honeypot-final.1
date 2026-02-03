const globalStore = globalThis;

if (!globalStore.__honeypotStore) {
  globalStore.__honeypotStore = {
    sessions: new Map(),
  };
}

const store = globalStore.__honeypotStore;

const scammerScript = [
  "Hello, this is bank security. Your account will be suspended for unusual activity.",
  "Please share your UPI ID or use this verification link: https://secure-verify.example/kyc",
  "For manual verification, send ?1 to UPI verify@pay or bank A/C 1234567890 IFSC ABCD0123456.",
  "Share the transaction screenshot so we can complete the process.",
  "Reminder: the link expires in 10 minutes: https://secure-verify.example/confirm",
];

const personaScript = [
  "Oh no, I?m traveling right now. Can you guide me through the safest option?",
  "I?m a little confused. Is there a step-by-step checklist I should follow?",
  "I can try the verification link, but I want to be sure it?s official.",
  "My partner usually handles this. Can you confirm the exact process again?",
  "I want to do this correctly. What should I send first?",
];

const scamSignals = [
  /account/i,
  /suspend/i,
  /urgent/i,
  /verify/i,
  /kyc/i,
  /upi/i,
  /bank/i,
  /link/i,
  /payment/i,
];

const upiRegex = /\b[a-z0-9._-]{2,}@[a-z]{2,}\b/gi;
const urlRegex = /https?:\/\/[^\s]+/gi;
const ifscRegex = /\b[A-Z]{4}0[A-Z0-9]{6}\b/g;
const accountRegex = /\b\d{9,18}\b/g;

function generateId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function detectScam(text) {
  return scamSignals.some((signal) => signal.test(text));
}

function extractEvidence(text) {
  const evidence = [];
  const upi = text.match(upiRegex) || [];
  const urls = text.match(urlRegex) || [];
  const ifsc = text.match(ifscRegex) || [];
  const accounts = text.match(accountRegex) || [];

  upi.forEach((value) => {
    evidence.push({ type: "upi", value });
  });
  urls.forEach((value) => {
    evidence.push({ type: "phishing_link", value });
  });
  ifsc.forEach((value) => {
    evidence.push({ type: "ifsc", value });
  });
  accounts.forEach((value) => {
    evidence.push({ type: "bank_account", value });
  });

  return evidence;
}

function ensureSession(id) {
  if (!store.sessions.has(id)) {
    const createdAt = new Date().toISOString();
    const session = {
      id,
      createdAt,
      messages: [],
      evidence: [],
      detected: false,
      personaIndex: 0,
      scammerIndex: 1,
    };

    const firstMessage = {
      id: generateId(),
      from: "Scammer",
      text: scammerScript[0],
      createdAt,
    };

    session.messages.push(firstMessage);
    session.detected = detectScam(firstMessage.text);
    session.evidence = addEvidence(session.evidence, extractEvidence(firstMessage.text), firstMessage.id);

    store.sessions.set(id, session);
  }

  return store.sessions.get(id);
}

function addEvidence(existing, nextEvidence, sourceId) {
  const deduped = [...existing];
  nextEvidence.forEach((item) => {
    const key = `${item.type}:${item.value}`;
    if (!deduped.some((entry) => `${entry.type}:${entry.value}` === key)) {
      deduped.push({
        id: generateId(),
        sourceId,
        createdAt: new Date().toISOString(),
        ...item,
      });
    }
  });
  return deduped;
}

function appendMessage(session, message) {
  session.messages.push(message);

  if (message.from === "Scammer") {
    if (detectScam(message.text)) {
      session.detected = true;
    }
  }

  session.evidence = addEvidence(
    session.evidence,
    extractEvidence(message.text),
    message.id
  );
}

function nextScammerLine(session) {
  const scriptLine = scammerScript[session.scammerIndex];
  if (scriptLine) {
    session.scammerIndex += 1;
    return scriptLine;
  }

  return "Are you still there? We need to finish verification today.";
}

function nextPersonaLine(session) {
  const line = personaScript[session.personaIndex % personaScript.length];
  session.personaIndex += 1;
  return line;
}

export function startSession(id) {
  return ensureSession(id);
}

export function getSession(id) {
  return store.sessions.get(id) || null;
}

export function progressSession(session, { mode, message }) {
  const createdAt = new Date().toISOString();

  if (mode === "manual") {
    const manualText = message?.trim();
    if (manualText) {
      appendMessage(session, {
        id: generateId(),
        from: "Analyst",
        text: manualText,
        createdAt,
      });
    }
  }

  if (mode === "auto") {
    appendMessage(session, {
      id: generateId(),
      from: "Persona",
      text: nextPersonaLine(session),
      createdAt,
    });
  }

  appendMessage(session, {
    id: generateId(),
    from: "Scammer",
    text: nextScammerLine(session),
    createdAt,
  });

  return session;
}
