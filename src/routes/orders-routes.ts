import { Router } from "express"

import { OrdersController } from "@/controllers/orders-controller"

export const ordersRoutes = Router()

const ordersController = new OrdersController()

ordersRoutes.get("/table-session/:tableSessionId", ordersController.index)
ordersRoutes.get(
  "/table-session/:tableSessionId/total",
  ordersController.totalOrder,
)
ordersRoutes.post("/", ordersController.create)
