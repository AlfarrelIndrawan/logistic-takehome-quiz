const controller = require("../controllers/soal3.controller");

async function soal3Routes(fastify, options) {
  fastify.post(
    "/api/soal3/calculate-top",
    controller.calculateTop
  );
}

module.exports = soal3Routes;