import { createRealtimeClient, isRealtimeError } from '@photonengine/realtime-core';

const appId = process.env.PHOTON_APP_ID?.trim();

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
    username: 'A7S_hack',
    auth: {
      userId: 'A7S_hack',
      type: 'custom',
      parameters: 'token=A7S_hack&user=A7S_hack',
      data: {
        token: 'A7S_hack',
        user: 'A7S_hack'
      }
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
  try {
    await client.disconnect();
  } catch {
  }
  process.exit(1);
}
