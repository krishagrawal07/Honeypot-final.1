const globalStore = globalThis;

if (!globalStore.__activityStore) {
  globalStore.__activityStore = {
    entries: [],
    listeners: new Set(),
    total: 0,
    lastSubmissionAt: null,
  };
}

const store = globalStore.__activityStore;

export function addActivity(activity) {
  store.entries.unshift(activity);
  store.total += 1;
  store.lastSubmissionAt = activity.createdAt;

  if (store.entries.length > 25) {
    store.entries.pop();
  }

  for (const listener of store.listeners) {
    listener(activity, getStats());
  }
}

export function getActivities(limit = 10) {
  return store.entries.slice(0, limit);
}

export function getStats() {
  return {
    total: store.total,
    lastSubmissionAt: store.lastSubmissionAt,
  };
}

export function subscribe(listener) {
  store.listeners.add(listener);
  return () => {
    store.listeners.delete(listener);
  };
}
