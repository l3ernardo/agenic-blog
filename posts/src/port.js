function parsePort(portValue = '4000') {
  const port = Number(portValue);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return port;
}

module.exports = parsePort;
