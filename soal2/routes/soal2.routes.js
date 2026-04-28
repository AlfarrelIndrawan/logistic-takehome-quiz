const controller = require("../controllers/soal2.controller");

async function soal2Routes(fastify, options) {
  // 1. get truck_id by license plate
  fastify.get(
    "/api/soal2/truck-id/:licensePlate",
    controller.getTruckIdByLicensePlate
  );

  // 2. get latest location by truck_id
  fastify.get(
    "/api/soal2/latest-location/:truckId",
    controller.getLatestLocation
  );

  // 3. get trucks count in radius
  fastify.post(
    "/api/soal2/trucks-in-radius",
    controller.getTruckCountInRadius
  );
}

module.exports = soal2Routes;