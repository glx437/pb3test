import { createRealtimeClient, isRealtimeError } from '@photonengine/realtime-core';

const appId = process.env.PHOTON_APP_ID;

if (!appId) {
  console.error('PHOTON_APP_ID secret is not set');
  process.exit(1);
}

const client = await createRealtimeClient({
  appId,
  appVersion: '1.0'
});

try {
  await client.connect();
  console.log('Connection succeeded. App ID is valid and anonymous auth is allowed.');
} catch (error) {
  if (isRealtimeError(error)) {
    console.log(`Connection failed (${error.code}): ${error.message}`);
  } else {
    throw error;
  }
}
