const db = require("../../config/db");

exports.findTruckByLicensePlate = async (licensePlate) => {
  return await db("trucks")
    .select("truck_id", "license_plate_number")
    .where("license_plate_number", licensePlate)
    .first();
};

exports.findLatestLocationByTruckId = async (truckId) => {
  return await db("location_history")
    .select(
      "id",
      "truck_id",
      "timestamp",
      "latitude",
      "longitude",
      "address"
    )
    .where("truck_id", truckId)
    .orderBy("timestamp", "desc")
    .first();
};

exports.findTruckCountInRadius = async ({
  latitude,
  longitude,
  radiusKm,
}) => {
  // rough bounding box
  const latRange = radiusKm / 111;
  const lngRange =
    radiusKm / (111 * Math.cos((latitude * Math.PI) / 180));

  const latestLocations = db("location_history as lh")
    .select("lh.*")
    .joinRaw(`
      INNER JOIN (
        SELECT truck_id, MAX(timestamp) as latest_timestamp
        FROM location_history
        GROUP BY truck_id
      ) latest
      ON lh.truck_id = latest.truck_id
      AND lh.timestamp = latest.latest_timestamp
    `);

  const rows = await latestLocations
    .whereBetween("lh.latitude", [
      latitude - latRange,
      latitude + latRange,
    ])
    .whereBetween("lh.longitude", [
      longitude - lngRange,
      longitude + lngRange,
    ]);

  return {
    totalTruck: rows.length,
    trucks: rows,
  };
};