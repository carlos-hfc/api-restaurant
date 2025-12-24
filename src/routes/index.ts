import { Router } from "express"

import { productsRoutes } from "./produtcts-routes"

export const routes = Router()

routes.use("/products", productsRoutes)
