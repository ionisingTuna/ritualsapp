const MESSAGE = 'Cloud habit data could not load';

export function mayReportCloudHabitFailure({ authenticated, enabled, dsn, production, https }) {
  return authenticated === true && enabled === true && Boolean(dsn?.trim()) && production === true && https === true;
}

export function cloudHabitLoadEvent(event, environment) {
  return { event_id: event.event_id, timestamp: event.timestamp, platform: 'javascript',
    level: 'error', message: MESSAGE, environment, fingerprint: ['ritualsapp', 'cloud-habit-read'] };
}
