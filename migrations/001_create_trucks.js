exports.up = function (knex) {
  return knex.schema.createTable("trucks", (table) => {
    table.bigIncrements("truck_id").primary();

    table
      .string("license_plate_number", 30)
      .notNullable()
      .unique();

    table.timestamps(true, true);

    table.index(["license_plate_number"], "idx_license_plate");
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("trucks");
};