import { refrigeranteRepository } from "../repositories/refrigerantes.repository.js";
import type { CriarRefrigerante, Refrigerante } from "../types/refrigerantes.js";

class RefrigeranteServices {
    async create(dados: CriarRefrigerante): Promise<Refrigerante>{
        return await refrigeranteRepository.create(dados)
    }
    async getAll(): Promise<Refrigerante[]>{
        return await refrigeranteRepository.getAll()
    }
    async getById(id:string): Promise<Refrigerante>{
        return await refrigeranteRepository.getById(id)
    }
    async update(id: string, dados: CriarRefrigerante): Promise<Refrigerante>{
        return await refrigeranteRepository.update(id, dados)
    }
    async delete(id: string): Promise<Refrigerante>{
        return await refrigeranteRepository.delete(id)
    }
}

export const refrigeranteServices = new RefrigeranteServices