const fastify = require("fastify")({
  logger: true,
});

module.exports = () => fastify;