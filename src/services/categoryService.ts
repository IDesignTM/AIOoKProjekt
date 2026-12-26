import type { ApiCategory } from "../types/category";


export const CategoryService = {
    async getAll(): Promise<ApiCategory[]> {
        const response = await fetch('http://localhost:3000/categories', { method: 'GET' });

        return response.json()
    
    },

    async create(name: string): Promise<ApiCategory> {
        const response = await fetch('http://localhost:3000/categories', { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({name}) });

        return response.json()
    }
}