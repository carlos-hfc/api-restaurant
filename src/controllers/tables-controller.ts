import { NextFunction, Request, Response } from "express"

import { knex } from "@/database/knex"

export class TablesController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const tables = await knex<TableRepository>("tables")
        .select()
        .orderBy("tableNumber")

      return response.json(tables)
    } catch (error) {
      next(error)
    }
  }
}
