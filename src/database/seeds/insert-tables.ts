import { Knex } from "knex"

export async function seed(knex: Knex): Promise<void> {
  await knex("tables").del()

  await knex("tables").insert([
    { tableNumber: 1 },
    { tableNumber: 2 },
    { tableNumber: 3 },
    { tableNumber: 4 },
    { tableNumber: 5 },
  ])
}
