import { NextFunction, Request, Response } from "express"

export class ProductsController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      return response.json({ messaage: "OK" })
    } catch (error) {
      next(error)
    }
  }
}
