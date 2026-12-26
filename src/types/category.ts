import type { Product } from "./product";

export interface Category {
    id: string;
    name: string;
    products: Product[];
}

export interface ApiCategory {
    id: string;
    name: string;
}