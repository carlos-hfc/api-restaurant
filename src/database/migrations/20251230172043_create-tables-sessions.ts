import type { Knex } from "knex"

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("tablesSessions", table => {
    table.increments("id").primary()
    table.integer("tableId").notNullable().references("id").inTable("tables")
    table.timestamp("openedAt").defaultTo(knex.fn.now())
    table.timestamp("closedAt")
    table.timestamp("createdAt").defaultTo(knex.fn.now())
    table.timestamp("updatedAt").defaultTo(knex.fn.now())
  })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("tablesSessions")
}
