import type { Category } from "../types/category";


export const CategoryService = {
    async getAll(): Promise<Category[]> {
        const response = await fetch('http://localhost:3001/categories', { method: 'GET' });
        const categories = await response.json();

        return categories.map((c: Category) => ({
            ...c,
            id: Number(c.id),
            products: []
        }));
    
    },

    async create(name: string): Promise<Category> {
        const categories = await this.getAll();
        const nextId = categories.length > 0 ? Math.max(...categories.map(c => Number(c.id))) + 1 : 1;

        const response = await fetch('http://localhost:3001/categories', { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({id: nextId, name}) });
        const category = await response.json();

        return { ...category, id: Number(category.id), products: [] }
    }
}