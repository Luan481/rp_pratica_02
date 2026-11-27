import { db } from "../database/knex.js";
import type { CriarRefrigerante, Refrigerante } from "../types/refrigerantes.js";

class RefrigeranteRepository {
    async create(dados: CriarRefrigerante): Promise<Refrigerante>{
        const [refrigeranteCriado] = await db("refrigerantes").insert(dados).returning("*")
        return refrigeranteCriado
    }
    async getAll(): Promise<Refrigerante[]>{
        const refrigerantes = await db("refrigerantes").select("*")
        return refrigerantes
    }
    async getById(id:string): Promise<Refrigerante>{
        const [refrigeranteCriado] = await db("refrigerantes").where({id}).select("*")
        return refrigeranteCriado
    }
    async update(id: string, dados: CriarRefrigerante): Promise<Refrigerante>{
        const [refrigeranteCriado] = await db("refrigerantes").where({id}).update(dados).returning("*")
        return refrigeranteCriado
    }
    async delete(id: string): Promise<Refrigerante>{
        const [refrigeranteCriado] = await db("refrigerantes").where({id}).delete("*")
        return refrigeranteCriado
    }
}

export const refrigeranteRepository = new RefrigeranteRepository