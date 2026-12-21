import type { NewProduct, Product } from "../types/product";

function convertProduct(product: Product): Product{
    return {...product,
        id: Number(product.id),
        expire_date: new Date(product.expire_date),
        amount: Number(product.amount),
        categoryId: Number(product.categoryId)}
}

export const ProductService = {
    async getAll(): Promise<Product[]> {
        const response = await fetch('http://localhost:3001/products', { method: 'GET' });
        const products = await response.json();

        return products.map(convertProduct)
    
    },

    async getById(id: number): Promise<Product> {
        const response = await fetch(`http://localhost:3001/products/${id}`, { method: 'GET' });
        const product = await response.json();

        return convertProduct(product)
    
    },

    async create(newProduct: NewProduct): Promise<Product> {
        const products = await this.getAll();
        const nextId = products.length > 0 ? Math.max(...products.map(p => Number(p.id))) + 1 : 1;

        const response = await fetch('http://localhost:3001/products', { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({...newProduct, id: nextId, expire_date: new Date(newProduct.expire_date).toISOString().split('T')[0]}) });
        const product = await response.json();

        return convertProduct(product)
    
    },
    
    async update(id: number, newProduct: NewProduct): Promise<Product> {
        const response = await fetch(`http://localhost:3001/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({...newProduct, id, expire_date: new Date(newProduct.expire_date).toISOString().split('T')[0]})});
        const product = await response.json();

        return convertProduct(product)
    
    },

    async delete(id: number): Promise<void> {
        await fetch(`http://localhost:3001/products/${id}`, { method: 'DELETE' });
    }
}
