// Simple smoke test: register -> login -> get users
// Usage: node scripts/smokeTest.js

const baseUrl = 'http://localhost:5000';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  try {
    const timestamp = Date.now();
    const username = `smoketest_${timestamp}`;
    const email = `smoketest+${timestamp}@example.com`;
    const password = 'smokeTest123';

    console.log('Registering user:', email);
    let res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });
    const reg = await res.json().catch(() => ({}));
    console.log('Register status:', res.status, reg);

    // If registration fails due to duplicate quickly, continue to login
    await wait(200);

    console.log('Logging in...');
    res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const login = await res.json().catch(() => ({}));
    console.log('Login status:', res.status, login);

    if (!login.token) {
      console.error('No token returned, aborting smoke test.');
      process.exitCode = 2;
      return;
    }

    const token = login.token;
    console.log('Fetching /api/users with token...');
    res = await fetch(`${baseUrl}/api/users`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    const users = await res.json().catch(() => ({}));
    console.log('Get users status:', res.status);
    console.log('Users response:', users);

    console.log('\nSmoke test completed.');
  } catch (err) {
    console.error('Smoke test error:', err);
    process.exitCode = 1;
  }
}

run();
