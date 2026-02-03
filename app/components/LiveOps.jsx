"use client";

import { useEffect, useMemo, useState } from "react";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
});

export default function LiveOps() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, lastSubmissionAt: null });
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/activity")
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted || !data?.ok) return;
        setItems(data.items || []);
        setStats(data.stats || { total: 0, lastSubmissionAt: null });
      })
      .catch(() => undefined);

    const events = new EventSource("/api/activity/stream");
    events.onopen = () => setConnected(true);
    events.onerror = () => setConnected(false);

    events.addEventListener("snapshot", (event) => {
      try {
        const parsed = JSON.parse(event.data);
        if (!parsed) return;
        setItems(parsed.items || []);
        setStats(parsed.stats || { total: 0, lastSubmissionAt: null });
      } catch {
        // Ignore malformed payloads
      }
    });

    events.addEventListener("activity", (event) => {
      try {
        const activity = JSON.parse(event.data);
        setItems((prev) => [activity, ...prev].slice(0, 12));
      } catch {
        // Ignore malformed payloads
      }
    });

    events.addEventListener("stats", (event) => {
      try {
        const nextStats = JSON.parse(event.data);
        setStats(nextStats || { total: 0, lastSubmissionAt: null });
      } catch {
        // Ignore malformed payloads
      }
    });

    return () => {
      isMounted = false;
      events.close();
    };
  }, []);

  const lastSeen = useMemo(() => {
    if (!stats.lastSubmissionAt) return "No submissions yet";
    return timeFormatter.format(new Date(stats.lastSubmissionAt));
  }, [stats.lastSubmissionAt]);

  return (
    <div className="live-grid">
      <div className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Live activity</p>
            <h3>Real-time evidence intake</h3>
          </div>
          <div className={`status ${connected ? "status--live" : "status--idle"}`}>
            <span className="status-dot" />
            {connected ? "Live" : "Offline"}
          </div>
        </div>

        <div className="activity-list">
          {items.length === 0 ? (
            <p className="muted">No live submissions yet. Submit the form to test.</p>
          ) : (
            items.map((item) => (
              <div className="activity-item" key={item.id}>
                <div>
                  <p className="activity-title">
                    {item.name} ? {item.organization}
                  </p>
                  <p className="activity-meta">
                    {item.email} ? {item.volume}
                  </p>
                </div>
                <span className="activity-time">
                  {timeFormatter.format(new Date(item.createdAt))}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="panel panel--metrics">
        <p className="eyebrow">Realtime metrics</p>
        <div className="metric-row">
          <span>Total requests</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="metric-row">
          <span>Last intake</span>
          <strong>{lastSeen}</strong>
        </div>
        <div className="metric-row">
          <span>Routing status</span>
          <strong>{connected ? "Streaming" : "Reconnecting"}</strong>
        </div>
        <div className="metric-row">
          <span>Queue state</span>
          <strong>{connected ? "Processing" : "Paused"}</strong>
        </div>
      </div>
    </div>
  );
}
