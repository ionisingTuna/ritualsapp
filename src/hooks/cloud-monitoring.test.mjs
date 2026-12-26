import assert from 'node:assert/strict';
import test from 'node:test';
import { cloudHabitLoadEvent, mayReportCloudHabitFailure } from './cloud-monitoring-event.js';

const approvedCloud = { authenticated: true, enabled: true, dsn: 'app-dsn', production: true, https: true };

test('cloud error reports require HTTPS, explicit configuration and a signed-in user', () => {
  assert.equal(mayReportCloudHabitFailure(approvedCloud), true);
  for (const flag of Object.keys(approvedCloud)) {
    assert.equal(mayReportCloudHabitFailure({ ...approvedCloud, [flag]: undefined }), false, flag);
  }
  assert.equal(mayReportCloudHabitFailure({ ...approvedCloud, dsn: ' ' }), false);
});

test('the event never contains source errors or private application data', () => {
  const event = cloudHabitLoadEvent({ event_id: 'test', timestamp: 1, message: 'private',
    exception: { value: 'private habit' }, extra: { goal: 'private' }, request: { url: 'private' },
    user: { email: 'private' }, server_name: 'private', breadcrumbs: [{ message: 'private' }] }, 'staging');
  assert.deepEqual(event, { event_id: 'test', timestamp: 1, platform: 'javascript', level: 'error',
    message: 'Cloud habit data could not load', environment: 'staging', fingerprint: ['ritualsapp', 'cloud-habit-read'] });
});
