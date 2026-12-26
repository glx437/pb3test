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
  await client.connect({
    auth: {
      type: 'custom',
      userId: 'A7S_hack',
      parameters: 'p=a&game=3&ref=A:A7S_hack&code=4/TPdB1ter7eJ7cQ0lGBa6p1Cn-sSHJEXmPJ7t1-v4_ds#'
    }
  });
  console.log('Connection succeeded with custom authentication.');
  await client.disconnect();
  process.exit(0);
} catch (error) {
  if (isRealtimeError(error)) {
    console.log(`Connection failed (${error.code}): ${error.message}`);
  } else {
    console.log('Connection failed with unknown error:', error);
  }
  process.exit(1);
}
