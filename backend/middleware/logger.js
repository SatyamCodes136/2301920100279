const morgan = require("morgan");

// Log HTTP requests in development format
const logger = morgan("dev");

module.exports = logger;