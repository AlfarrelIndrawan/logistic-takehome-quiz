const controller = require("../controllers/soal1.controller");

async function soal1Routes(fastify, options) {
  fastify.post("/api/soal1/parse", controller.parseText);
}

module.exports = soal1Routes;