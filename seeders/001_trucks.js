exports.seed = async function (knex) {
  await knex("trucks").del();

  await knex("trucks").insert([
    {
      truck_id: 1,
      license_plate_number: "B 1234 ABC",
    },
    {
      truck_id: 2,
      license_plate_number: "D 5678 XYZ",
    },
    {
      truck_id: 3,
      license_plate_number: "F 9999 QWE",
    },
  ]);
};
