import { NextFunction, Request, Response } from "express"
import z from "zod"

import { knex } from "@/database/knex"
import { AppError } from "@/utils/app-error"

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

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const paramSchema = z.object({
        id: z
          .string()
          .transform(Number)
          .refine(value => !isNaN(value), { message: "ID must be a number" }),
      })

      const { id } = paramSchema.parse(request.params)

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id })
        .first()

      if (!product) {
        throw new AppError("Product not found", 404)
      }

      const bodySchema = z.object({
        name: z.string().trim().min(6).optional(),
        price: z.number().positive().optional(),
      })

      const { name, price } = bodySchema.parse(request.body)

      await knex<ProductRepository>("products")
        .update({ name, price, updatedAt: knex.fn.now() })
        .where({ id })

      return response.json()
    } catch (error) {
      next(error)
    }
  }

  async remove(request: Request, response: Response, next: NextFunction) {
    try {
      const paramSchema = z.object({
        id: z
          .string()
          .transform(Number)
          .refine(value => !isNaN(value), { message: "ID must be a number" }),
      })

      const { id } = paramSchema.parse(request.params)

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id })
        .first()

      if (!product) {
        throw new AppError("Product not found", 404)
      }

      await knex<ProductRepository>("products").delete().where({ id })

      return response.status(204).json()
    } catch (error) {
      next(error)
    }
  }
}
