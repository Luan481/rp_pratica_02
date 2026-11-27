import type { Request, Response } from "express";
import type { CriarRefrigerante, Refrigerante } from "../types/refrigerantes.js";
import { refrigeranteServices } from "../services/refrigerantes.service.js";

class RefrigeranteControllers {
    async create(req: Request<{}, {}, CriarRefrigerante>, res: Response<Refrigerante | { error: string } | { message: string }>): Promise<Response> {
        try {
            const dados = req.body
            const refrigerante = await refrigeranteServices.create(dados)

            if (!refrigerante) {
                return res.status(400).json({ error: "Erro ao inserir refrigerante" })
            }

            return res.status(201).json({ message: "Refrigerante Inserido!" })
        } catch (error) {
            return res.status(400).json({ error: "Erro no banco de dados" })
        }
    }
    async getAll(req: Request, res: Response<Refrigerante[] | { error: string } | { message: string }>): Promise<Response> {
        try {

            const refrigerante = await refrigeranteServices.getAll()


            return res.status(200).json(refrigerante)
        } catch (error) {
            return res.status(400).json({ error: "Erro no banco de dados" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Refrigerante | { error: string } | { message: string } | { refrigerante: Refrigerante }>): Promise<Response> {
        try {
            const id = req.params.id
            const refrigerante = await refrigeranteServices.getById(id)

            if (!refrigerante) {
                return res.status(404).json({ error: "Erro ao buscar refrigerante" })
            }

            return res.status(200).json({ message: "Refrigerante Encontrado!", refrigerante: refrigerante })
        } catch (error) {
            return res.status(400).json({ error: "Erro no banco de dados" })
        }
    }
    async update(req: Request<{ id: string }, {}, CriarRefrigerante>, res: Response<Refrigerante | { error: string } | { message: string } | { message: string } | { refrigerante: Refrigerante }>): Promise<Response> {
        try {
            const id = req.params.id
            const dados = req.body
            const refrigerante = await refrigeranteServices.update(id, dados)

            if (!refrigerante) {
                return res.status(400).json({ error: "Erro ao atualizar refrigerante" })
            }

            return res.status(200).json({ message: "Refrigerante atualizado!", refrigerante: refrigerante })
        } catch (error) {
            return res.status(400).json({ error: "Erro no banco de dados" })
        }
    }
    async delete(req: Request<{ id: string }>, res: Response<Refrigerante | { error: string } | { message: string }>): Promise<Response> {
        try {
            const id = req.params.id
            const refrigerante = await refrigeranteServices.delete(id)

            if (!refrigerante) {
                return res.status(400).json({ error: "Erro ao deletar refrigerante" })
            }

            return res.status(200).json({ message: "Refrigerante Deletado Com Sucesso!" })
        } catch (error) {
            return res.status(400).json({ error: "Erro no banco de dados" })
        }
    }
}

export const refrigeranteControllers = new RefrigeranteControllers