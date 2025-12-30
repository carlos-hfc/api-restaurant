import { NextFunction, Request, Response } from "express"
import z from "zod"

import { knex } from "@/database/knex"
import { AppError } from "@/utils/app-error"

export class OrdersController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const paramsSchema = z.object({
        tableSessionId: z
          .string()
          .transform(value => Number(value))
          .refine(value => !isNaN(value), { message: "ID must be a number" }),
      })

      const { tableSessionId } = paramsSchema.parse(request.params)

      const orders = await knex<OrderRepository>("orders")
        .where({
          tableSessionId,
        })
        .select(
          "orders.*",
          "products.name",
          knex.raw("(orders.price * orders.quantity) as total"),
        )
        .join("products", "products.id", "orders.productId")
        .orderBy("orders.createdAt", "desc")

      return response.json(orders)
    } catch (error) {
      next(error)
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        tableSessionId: z.number(),
        productId: z.number(),
        quantity: z.number().positive(),
      })

      const { productId, quantity, tableSessionId } = bodySchema.parse(
        request.body,
      )

      const session = await knex<TablesSessionsRepository>("tablesSessions")
        .where({ id: tableSessionId })
        .first()

      if (!session) {
        throw new AppError("Session table not found")
      }

      if (session.closedAt) {
        throw new AppError("This table is closed")
      }

      const product = await knex<ProductRepository>("products")
        .where({ id: productId })
        .first()

      if (!product) {
        throw new AppError("Product not found")
      }

      await knex<OrderRepository>("orders").insert({
        tableSessionId,
        quantity,
        productId,
        price: product.price,
      })

      return response.status(201).json()
    } catch (error) {
      next(error)
    }
  }

  async totalOrder(request: Request, response: Response, next: NextFunction) {
    try {
      const paramsSchema = z.object({
        tableSessionId: z
          .string()
          .transform(value => Number(value))
          .refine(value => !isNaN(value), { message: "ID must be a number" }),
      })

      const { tableSessionId } = paramsSchema.parse(request.params)

      const order = await knex<OrderRepository>("orders")
        .where({ tableSessionId })
        .select(
          knex.raw("COALESCE(SUM(orders.price * orders.quantity), 0) as total"),
          knex.raw("COALESCE(SUM(orders.quantity), 0) as quantity"),
        )
        .first()

      return response.json(order)
    } catch (error) {
      next(error)
    }
  }
}
