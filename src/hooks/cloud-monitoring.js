import { cloudHabitLoadEvent, mayReportCloudHabitFailure } from './cloud-monitoring-event.js';

let reportedInThisPage = false;

export function reportCloudHabitLoadFailure(authenticated) {
  const dsn = import.meta.env.VITE_RITUALS_SENTRY_DSN?.trim();
  if (!mayReportCloudHabitFailure({
    authenticated,
    enabled: import.meta.env.VITE_RITUALS_SENTRY_ENABLED === 'true',
    dsn,
    production: import.meta.env.PROD,
    https: typeof window !== 'undefined' && window.location.protocol === 'https:',
  }) || reportedInThisPage) return;
  reportedInThisPage = true;
  void import('@sentry/browser').then(({ init, captureEvent }) => {
    const environment = import.meta.env.VITE_RITUALS_SENTRY_ENVIRONMENT || 'production';
    init({ dsn, environment, defaultIntegrations: false, sendDefaultPii: false,
      enableLogs: false, tracesSampleRate: 0,
      beforeSend: (event) => cloudHabitLoadEvent(event, environment) });
    captureEvent(cloudHabitLoadEvent({}, environment));
  }).catch(() => { /* Reporting must not disturb the cloud sync error UI. */ });
}
