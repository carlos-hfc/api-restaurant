import { NextFunction, Request, Response } from "express"
import { ZodError } from "zod"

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

  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Validation error",
      issues: error.flatten().fieldErrors,
    })
  }

  return response.status(500).json({ message: error.message })
}
