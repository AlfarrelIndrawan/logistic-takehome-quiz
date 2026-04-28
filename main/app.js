const fastify = require("fastify")({
  logger: true,
});

const soal1Routes = require("../soal1/routes/soal1.routes");
const soal2Routes = require("../soal2/routes/soal2.routes");

fastify.register(soal1Routes);
fastify.register(soal2Routes);

module.exports = () => fastify;