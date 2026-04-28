const fastify = require("fastify")({
  logger: true,
});

const soal1Routes = require("../soal1/routes/soal1.routes");
const soal2Routes = require("../soal2/routes/soal2.routes");
const soal3Routes = require("../soal3/routes/soal3.routes");

fastify.register(soal1Routes);
fastify.register(soal2Routes);
fastify.register(soal3Routes);

module.exports = () => fastify;