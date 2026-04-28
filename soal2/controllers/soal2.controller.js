const service = require("../services/soal2.service");

exports.getTruckIdByLicensePlate = async (request, reply) => {
  try {
    const { licensePlate } = request.params;

    if (!licensePlate) {
        return reply.status(400).send({
            message: "license plate is required",
        });
    }

    const result = await service.getTruckIdByLicensePlate(
      licensePlate
    );

    if (!result) {
      return reply.status(404).send({
        message: "truck not found",
      });
    }

    return reply.send({
      message: "success",
      data: result,
    });
  } catch (error) {
    return reply.status(500).send({
      message: error.message,
    });
  }
};

exports.getLatestLocation = async (request, reply) => {
  try {
    const { truckId } = request.params;

    if (!truckId) {
        return reply.status(400).send({
            message: "truck ID is required",
        });
    }

    const result = await service.getLatestLocation(truckId);

    if (!result) {
      return reply.status(404).send({
        message: "location not found",
      });
    }

    return reply.send({
      message: "success",
      data: result,
    });
  } catch (error) {
    return reply.status(500).send({
      message: error.message,
    });
  }
};

exports.getTruckCountInRadius = async (request, reply) => {
  try {
    const { latitude, longitude, radiusKm = 10 } = request.body;

    if (!latitude || !longitude) {
      return reply.status(400).send({
        message: "latitude and longitude are required",
      });
    }

    const result = await service.getTruckCountInRadius({
      latitude,
      longitude,
      radiusKm,
    });

    return reply.send({
      message: "success",
      data: result,
    });
  } catch (error) {
    return reply.status(500).send({
      message: error.message,
    });
  }
};