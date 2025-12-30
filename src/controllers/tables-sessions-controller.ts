import { NextFunction, Request, Response } from "express"
import z from "zod"

import { knex } from "@/database/knex"
import { AppError } from "@/utils/app-error"

export class TablesSessionsController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const tablesSessions =
        await knex<TablesSessionsRepository>("tablesSessions").orderBy(
          "closedAt",
        )

      return response.json(tablesSessions)
    } catch (error) {
      next(error)
    }
  }

  async open(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        tableId: z.number(),
      })

      const { tableId } = bodySchema.parse(request.body)

      const session = await knex<TablesSessionsRepository>("tablesSessions")
        .where({
          tableId,
        })
        .orderBy("openedAt", "desc")
        .first()

      if (session && !session.closedAt) {
        throw new AppError("This table is already open")
      }

      await knex<TablesSessionsRepository>("tablesSessions").insert({
        tableId,
      })

      return response.status(201).json()
    } catch (error) {
      next(error)
    }
  }

  async close(request: Request, response: Response, next: NextFunction) {
    try {
      const paramSchema = z.object({
        id: z
          .string()
          .transform(value => Number(value))
          .refine(value => !isNaN(value), { message: "ID must be a number" }),
      })

      const { id } = paramSchema.parse(request.params)

      const session = await knex<TablesSessionsRepository>("tablesSessions")
        .where({ id })
        .first()

      if (!session) {
        throw new AppError("Session table not found")
      }

      if (session.closedAt) {
        throw new AppError("This session table is already closed")
      }

      await knex<TablesSessionsRepository>("tablesSessions")
        .update({
          closedAt: knex.fn.now(),
          updatedAt: knex.fn.now(),
        })
        .where({ id })

      return response.status(204).json()
    } catch (error) {
      next(error)
    }
  }
}
