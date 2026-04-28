const repository = require("../repositories/soal2.repository");

exports.getTruckIdByLicensePlate = async (licensePlate) => {
  return await repository.findTruckByLicensePlate(
    licensePlate
  );
};

exports.getLatestLocation = async (truckId) => {
  return await repository.findLatestLocationByTruckId(
    truckId
  );
};

exports.getTruckCountInRadius = async ({
  latitude,
  longitude,
  radiusKm,
}) => {
  return await repository.findTruckCountInRadius({
    latitude,
    longitude,
    radiusKm,
  });
};