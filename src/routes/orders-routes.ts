import { Router } from "express"

import { OrdersController } from "@/controllers/orders-controller"

export const ordersRoutes = Router()

const ordersController = new OrdersController()

ordersRoutes.get("/table-session/:tableSessionId", ordersController.index)
ordersRoutes.post("/", ordersController.create)
