import { createRealtimeClient, isRealtimeError } from '@photonengine/realtime-core';

const appId = process.env.PHOTON_APP_ID;

if (!appId) {
  console.error('PHOTON_APP_ID is missing');
  process.exit(1);
}

const client = await createRealtimeClient({
  appId,
  appVersion: '1.0'
});

try {
  await client.connect({
    auth: {
      type: 'custom'
    }
  });
  console.log('Connected successfully');
  await client.disconnect();
  process.exit(0);
} catch (error) {
  if (isRealtimeError(error)) {
    console.error(`Failed (${error.code}): ${error.message}`);
  } else {
    console.error('Failed:', error);
  }
  process.exit(1);
}
