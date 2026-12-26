import type { ApiProduct, NewProduct, Product } from "../types/product";

function convertProduct(product: ApiProduct): Product{
    return {...product,
        expire_date: new Date(product.expire_date),
        amount: Number(product.amount),
    }
}

export const ProductService = {
    async getAll(): Promise<Product[]> {
        const response = await fetch('http://localhost:3000/products', { method: 'GET' });
        const products = await response.json();

        return products.map(convertProduct)
    
    },

    async getById(id: string): Promise<Product> {
        const response = await fetch(`http://localhost:3000/products/${id}`, { method: 'GET' });
        const product = await response.json();

        return convertProduct(product)
    
    },

    async create(newProduct: NewProduct): Promise<Product> {
        const response = await fetch('http://localhost:3000/products', { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({...newProduct, expire_date: new Date(newProduct.expire_date).toISOString().split('T')[0]}) });
        const product = await response.json();

        return convertProduct(product)
    
    },
    
    async update(id: string, newProduct: NewProduct): Promise<Product> {
        const response = await fetch(`http://localhost:3000/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify({...newProduct, id, expire_date: new Date(newProduct.expire_date).toISOString().split('T')[0]})});
        const product = await response.json();

        return convertProduct(product)
    
    },

    async delete(id: string): Promise<void> {
        await fetch(`http://localhost:3000/products/${id}`, { method: 'DELETE' });
    }
}
