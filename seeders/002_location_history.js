exports.seed = async function (knex) {
  await knex("location_history").del();

  await knex("location_history").insert([
    {
      truck_id: 1,
      timestamp: "2026-04-28 10:00:00",
      latitude: -6.2088000,
      longitude: 106.8456000,
      address: "Jakarta Pusat",
    },
    {
      truck_id: 1,
      timestamp: "2026-04-28 12:00:00",
      latitude: -6.2100000,
      longitude: 106.8465000,
      address: "Jakarta Selatan",
    },
    {
      truck_id: 2,
      timestamp: "2026-04-28 11:00:00",
      latitude: -6.9147000,
      longitude: 107.6098000,
      address: "Bandung",
    },
    {
      truck_id: 3,
      timestamp: "2026-04-28 09:30:00",
      latitude: -6.4025000,
      longitude: 106.7942000,
      address: "Depok",
    },
  ]);
};