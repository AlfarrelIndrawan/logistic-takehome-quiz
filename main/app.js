const fastify = require("fastify")({
  logger: true,
});

const soal1Routes = require("../soal1/routes/soal1.routes");

fastify.register(soal1Routes);

module.exports = () => fastify;