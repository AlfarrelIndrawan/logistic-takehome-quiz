const buildApp = require("../../main/app");
const db = require("../../config/db");

describe("Soal 2 - Truck APIs", () => {
  let app;

  beforeAll(async () => {
    app = buildApp();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
    await db.destroy();
  });

  /*
    Seeder data:

    trucks:
    1 -> B 1234 ABC
    2 -> D 5678 XYZ
    3 -> F 9999 QWE

    latest locations:
    truck 1 -> 2026-04-28 12:00:00
    truck 2 -> 2026-04-28 11:00:00
    truck 3 -> 2026-04-28 09:30:00
  */

  describe("GET /api/soal2/truck-id/:licensePlate", () => {
    it("should return truck_id by license plate", async () => {
      const response = await app.inject({
        method: "GET",
        url: "/api/soal2/truck-id/B 1234 ABC",
      });

      expect(response.statusCode).toBe(200);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("success");
      expect(body.data).toEqual({
        truck_id: 1,
        license_plate_number: "B 1234 ABC",
      });
    });

    it("should return 404 if truck not found", async () => {
      const response = await app.inject({
        method: "GET",
        url: "/api/soal2/truck-id/NOT-FOUND",
      });

      expect(response.statusCode).toBe(404);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("truck not found");
    });
  });

  describe("GET /api/soal2/latest-location/:truckId", () => {
    it("should return latest truck location", async () => {
      const response = await app.inject({
        method: "GET",
        url: "/api/soal2/latest-location/1",
      });

      expect(response.statusCode).toBe(200);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("success");
      expect(body.data.truck_id).toBe(1);
      expect(body.data.latitude).toBeDefined();
      expect(body.data.longitude).toBeDefined();
      expect(body.data.timestamp).toBeDefined();
    });

    it("should return 404 if location not found", async () => {
      const response = await app.inject({
        method: "GET",
        url: "/api/soal2/latest-location/999",
      });

      expect(response.statusCode).toBe(404);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("location not found");
    });
  });

  describe("POST /api/soal2/trucks-in-radius", () => {
    it("should return total trucks inside radius", async () => {
      const response = await app.inject({
        method: "POST",
        url: "/api/soal2/trucks-in-radius",
        payload: {
          latitude: -6.2100000,
          longitude: 106.8200000,
          radiusKm: 20,
        },
      });

      expect(response.statusCode).toBe(200);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("success");
      expect(body.data.totalTruck).toBeDefined();
      expect(Array.isArray(body.data.trucks)).toBe(true);
    });

    it("should return 400 if latitude/longitude missing", async () => {
      const response = await app.inject({
        method: "POST",
        url: "/api/soal2/trucks-in-radius",
        payload: {},
      });

      expect(response.statusCode).toBe(400);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe(
        "latitude and longitude are required"
      );
    });
  });
});