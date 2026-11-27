
import { Router } from "express";
import { refrigeranteControllers } from "../controller/refrigerantes.controller.js";

export const refrigerantesRouter = Router()

refrigerantesRouter.post("/", refrigeranteControllers.create)
refrigerantesRouter.get("/", refrigeranteControllers.getAll)
refrigerantesRouter.get("/:id", refrigeranteControllers.getById)
refrigerantesRouter.patch("/:id", refrigeranteControllers.update)
refrigerantesRouter.delete("/:id", refrigeranteControllers.delete)