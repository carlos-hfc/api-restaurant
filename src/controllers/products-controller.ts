import { NextFunction, Request, Response } from "express"
import z from "zod"

import { knex } from "@/database/knex"

export class ProductsController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const querySchema = z.object({
        name: z.string().nullish(),
      })

      const { name } = querySchema.parse(request.query)

      const products = await knex<ProductRepository>("products")
        .select()
        .whereLike("name", `%${name ?? ""}%`)
        .orderBy("name")

      return response.json(products)
    } catch (error) {
      next(error)
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().trim().min(6),
        price: z.number().positive(),
      })

      const { name, price } = bodySchema.parse(request.body)

      await knex<ProductRepository>("products").insert({ name, price })

      return response.status(201).json()
    } catch (error) {
      next(error)
    }
  }
}
