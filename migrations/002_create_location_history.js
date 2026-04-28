exports.up = function (knex) {
  return knex.schema.createTable("location_history", (table) => {
    table.bigIncrements("id").primary();

    table
      .bigInteger("truck_id")
      .unsigned()
      .notNullable()
      .references("truck_id")
      .inTable("trucks")
      .onDelete("CASCADE");

    table.timestamp("timestamp").notNullable();

    table.decimal("latitude", 10, 7).notNullable();
    table.decimal("longitude", 10, 7).notNullable();

    table.string("address", 255).nullable();

    table.timestamps(true, true);

    // latest truck location
    table.index(
      ["truck_id", "timestamp"],
      "idx_truck_timestamp"
    );

    // radius search
    table.index(
      ["latitude", "longitude"],
      "idx_lat_long"
    );
  });

};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("location_history");
};