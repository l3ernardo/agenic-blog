const express = require('express');

const app = express();

const portValue = process.env.PORT ?? '4000';
const port = Number(portValue);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error(`Invalid PORT: ${portValue}. PORT must be an integer between 1 and 65535.`);
  process.exit(1);
}

app.listen(port, () => {
  console.log(`Posts service listening on port ${port}`);
});
