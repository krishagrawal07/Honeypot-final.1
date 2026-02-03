"use client";

import { useEffect, useMemo, useState } from "react";

export default function HoneypotConsole() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [evidence, setEvidence] = useState([]);
  const [detected, setDetected] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const [autoRun, setAutoRun] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const apiKey = process.env.NEXT_PUBLIC_HONEYPOT_KEY;

  const scamStatus = detected ? "Scam detected" : "Monitoring";

  const startSession = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/honeypot/start", {
        method: "POST",
        headers: apiKey ? { "x-api-key": apiKey } : {},
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || "Failed to start");
      setSessionId(data.sessionId);
      setMessages(data.messages || []);
      setEvidence(data.evidence || []);
      setDetected(Boolean(data.detected));
      setHandoff(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const stepSession = async (mode, message) => {
    if (!sessionId || loading) return;
    setLoading(true);
    try {
      const response = await fetch("/api/honeypot/next", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { "x-api-key": apiKey } : {}),
        },
        body: JSON.stringify({ sessionId, mode, message }),
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || "Failed to progress");
      setMessages(data.messages || []);
      setEvidence(data.evidence || []);
      setDetected(Boolean(data.detected));
      if (mode === "manual") {
        setInput("");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!autoRun || handoff || !sessionId) return;

    const interval = setInterval(() => {
      if (!loading) {
        stepSession("auto");
      }
    }, 6500);

    return () => clearInterval(interval);
  }, [autoRun, handoff, sessionId, loading]);

  const handleManualSend = (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    stepSession("manual", input.trim());
  };

  const exportPayload = useMemo(() => ({
    sessionId,
    detected,
    evidence,
    messages,
  }), [sessionId, detected, evidence, messages]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "honeypot-evidence.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="honeypot">
      <div className="honeypot__header">
        <div>
          <p className="eyebrow">Live honeypot</p>
          <h2>Interactive scam engagement console</h2>
          <p className="section-lede">
            Run a simulated scam workflow, keep the persona engaged, and capture evidence in
            real time. Toggle handoff to take over once a scam is detected.
          </p>
        </div>
        <div className="honeypot__controls">
          {!sessionId ? (
            <button className="btn btn--primary" type="button" onClick={startSession} disabled={loading}>
              {loading ? "Starting..." : "Start simulation"}
            </button>
          ) : (
            <>
              <button className="btn btn--ghost" type="button" onClick={() => stepSession("auto")} disabled={loading || handoff}>
                Auto reply
              </button>
              <button className="btn btn--ghost" type="button" onClick={() => setAutoRun((prev) => !prev)} disabled={handoff}>
                {autoRun ? "Stop auto-run" : "Auto-run"}
              </button>
              <button className="btn btn--ghost" type="button" onClick={handleExport}>
                Export JSON
              </button>
            </>
          )}
        </div>
      </div>

      <div className="honeypot__grid">
        <div className="panel honeypot__panel">
          <div className="panel__header">
            <div>
              <h3>Conversation</h3>
              <p className="muted">Persona engaged ? Evidence capture running</p>
            </div>
            <div className={`status ${detected ? "status--live" : "status--idle"}`}>
              <span className="status-dot" />
              {scamStatus}
            </div>
          </div>

          <div className="chat-log">
            {messages.length === 0 ? (
              <p className="muted">Start the simulation to see messages.</p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-bubble chat-bubble--${msg.from.toLowerCase()}`}
                >
                  <span className="chat-from">{msg.from}</span>
                  <p>{msg.text}</p>
                  <span className="chat-time">
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="chat-controls">
            {detected && !handoff && (
              <button className="btn btn--primary" type="button" onClick={() => setHandoff(true)}>
                Take over (handoff)
              </button>
            )}
            {handoff && (
              <button className="btn btn--ghost" type="button" onClick={() => setHandoff(false)}>
                Return to agent
              </button>
            )}
            {!detected && sessionId && (
              <span className="muted">Monitoring for scam signals?</span>
            )}
          </div>

          {handoff && (
            <form className="chat-input" onSubmit={handleManualSend}>
              <input
                type="text"
                placeholder="Type your response as the analyst"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
              <button className="btn btn--primary" type="submit" disabled={loading}>
                Send
              </button>
            </form>
          )}
        </div>

        <div className="panel honeypot__panel">
          <div className="panel__header">
            <div>
              <h3>Extracted evidence</h3>
              <p className="muted">Auto-parsed from scammer messages</p>
            </div>
          </div>

          <div className="evidence-list">
            {evidence.length === 0 ? (
              <p className="muted">No evidence captured yet.</p>
            ) : (
              evidence.map((item) => (
                <div className="evidence-item" key={item.id}>
                  <span className={`evidence-tag evidence-tag--${item.type}`}>
                    {item.type.replace("_", " ")}
                  </span>
                  <p>{item.value}</p>
                </div>
              ))
            )}
          </div>

          <p className="honeypot-note">
            Demo uses simulated scam messages for safe testing. Replace the script with real
            telemetry in production.
          </p>
        </div>
      </div>
    </div>
  );
}
