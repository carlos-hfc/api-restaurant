import { Router } from "express"

import { TablesSessionsController } from "@/controllers/tables-sessions-controller"

export const tablesSessionsRoutes = Router()

const tablesSessionsController = new TablesSessionsController()

tablesSessionsRoutes.get("/", tablesSessionsController.index)
tablesSessionsRoutes.post("/", tablesSessionsController.open)
tablesSessionsRoutes.patch("/:id", tablesSessionsController.close)
