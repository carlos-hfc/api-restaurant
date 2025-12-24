import { NextFunction, Request, Response } from "express"

import { AppError } from "@/utils/app-error"

export function errorHandler(
  error: any,
  request: Request,
  response: Response,
  _: NextFunction,
) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json(error)
  }

  return response.status(500).json({ message: error.message })
}
