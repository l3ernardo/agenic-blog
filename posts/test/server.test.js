const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');
const { test } = require('node:test');

const postsDirectory = path.resolve(__dirname, '..');
const serviceEntry = path.join(postsDirectory, 'src', 'index.js');
const startupTimeoutMs = 5000;
const exitTimeoutMs = 5000;
const cleanupTimeoutMs = 2000;

function spawnService(port) {
  const env = { ...process.env };

  if (port === undefined) {
    delete env.PORT;
  } else {
    env.PORT = String(port);
  }

  const child = spawn(process.execPath, [serviceEntry], {
    cwd: postsDirectory,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let stdout = '';
  let stderr = '';
  let closeResult;
  let spawnError;
  let resolveClosed;

  const closed = new Promise((resolve) => {
    resolveClosed = resolve;
  });

  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    stdout += chunk;
  });
  child.stderr.on('data', (chunk) => {
    stderr += chunk;
  });
  child.on('error', (error) => {
    spawnError = error;
  });
  child.once('close', (code, signal) => {
    closeResult = { code, signal };
    resolveClosed(closeResult);
  });

  return {
    child,
    closed,
    get closeResult() {
      return closeResult;
    },
    get output() {
      return `${stdout}${stderr}`;
    },
    get spawnError() {
      return spawnError;
    },
    get stderr() {
      return stderr;
    },
    get stdout() {
      return stdout;
    },
  };
}

function waitForOutput(service, expected, timeoutMs) {
  return new Promise((resolve, reject) => {
    let settled = false;

    const cleanup = () => {
      clearTimeout(timer);
      service.child.stdout.off('data', checkOutput);
      service.child.stderr.off('data', checkOutput);
    };

    const finish = (callback, value) => {
      if (settled) {
        return;
      }

      settled = true;
      cleanup();
      callback(value);
    };

    const checkOutput = () => {
      if (service.output.includes(expected)) {
        finish(resolve);
      }
    };

    const timer = setTimeout(() => {
      finish(
        reject,
        new Error(
          `Timed out waiting for "${expected}". Output: ${service.output}`,
        ),
      );
    }, timeoutMs);

    service.child.stdout.on('data', checkOutput);
    service.child.stderr.on('data', checkOutput);
    service.closed.then((result) => {
      if (!settled) {
        finish(
          reject,
          new Error(
            `Service exited before "${expected}" (code ${result.code}, signal ${result.signal}). Output: ${service.output}`,
          ),
        );
      }
    });

    if (service.spawnError) {
      finish(reject, service.spawnError);
    } else {
      checkOutput();
    }
  });
}

function waitForClose(service, timeoutMs) {
  if (service.closeResult) {
    return Promise.resolve(service.closeResult);
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(
        new Error(`Timed out waiting for process ${service.child.pid} to exit`),
      );
    }, timeoutMs);

    service.closed.then((result) => {
      clearTimeout(timer);
      resolve(result);
    });
  });
}

async function stopService(service) {
  if (service.closeResult) {
    return service.closeResult;
  }

  service.child.kill();
  return waitForClose(service, cleanupTimeoutMs);
}

async function getAvailablePort() {
  const server = net.createServer();

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const { port } = server.address();

  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });

  return port;
}

async function assertListening(port) {
  await new Promise((resolve, reject) => {
    const socket = net.connect(port, '127.0.0.1');
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error(`Timed out connecting to Posts on port ${port}`));
    }, startupTimeoutMs);

    socket.once('connect', () => {
      clearTimeout(timer);
      socket.destroy();
      resolve();
    });
    socket.once('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}

async function assertServiceStarts(port, expectedPort) {
  const service = spawnService(port);

  try {
    await waitForOutput(
      service,
      `Posts service listening on port ${expectedPort}`,
      startupTimeoutMs,
    );
    await assertListening(expectedPort);
  } finally {
    await stopService(service);
  }
}

async function assertInvalidPortExits(port) {
  const service = spawnService(port);

  try {
    const result = await waitForClose(service, exitTimeoutMs);

    assert.equal(result.code, 1, service.output);
    assert.match(
      service.stderr,
      new RegExp(
        `Invalid PORT: ${port}\\. PORT must be an integer between 1 and 65535\\.`,
      ),
    );
    assert.doesNotMatch(service.stdout, /Posts service listening/);
  } finally {
    await stopService(service);
  }
}

test(
  'starts the actual Posts service on default port 4000 when PORT is unset',
  { timeout: 10000 },
  async () => {
    await assertServiceStarts(undefined, 4000);
  },
);

test(
  'starts the actual Posts service on a valid custom port',
  { timeout: 10000 },
  async () => {
    const port = await getAvailablePort();
    await assertServiceStarts(port, port);
  },
);

test(
  'exits with an error for an invalid port',
  { timeout: 10000 },
  async () => {
    await assertInvalidPortExits('invalid');
  },
);

test(
  'exits with an error for an out-of-range port',
  { timeout: 10000 },
  async () => {
    await assertInvalidPortExits('65536');
  },
);

test('temporary CI failure-path probe', () => {
  assert.fail('Intentional temporary failure to verify GitHub Actions reporting');
});
