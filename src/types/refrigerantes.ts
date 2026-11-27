export interface Refrigerante {
    id: string
    nome: string
    marca: string
    sabor: string
    volume_ml: number
    preco: number
    quantidade_estoque: number
}

export interface CriarRefrigerante {
    nome: string
    marca: string
    sabor: string
    volume_ml: number
    preco: number
    quantidade_estoque: number
}