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

  async create(request: Request, response: Response, next: NextFunction) {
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
}
