import { Knex } from "knex"

export async function seed(knex: Knex): Promise<void> {
  await knex("products").del()

  await knex("products").insert([
    { price: 45, name: "Nhoque quatro queijos" },
    { price: 60, name: "Isca de frango" },
    { price: 100, name: "Tilápia com alcaparras" },
    { price: 75, name: "Bolinho de mandioca" },
    { price: 65, name: "Escondidinho de carne de sol" },
    { price: 40, name: "Porção de batatas fritas" },
    { price: 36, name: "Executivo de frango grelhado" },
    { price: 39, name: "Executivo de tilápia grelhada" },
    { price: 30, name: "Caldo de palmito" },
    { price: 7.5, name: "Refrigerante 350ml" },
    { price: 10, name: "Suco de laranja 440ml" },
  ])
}
