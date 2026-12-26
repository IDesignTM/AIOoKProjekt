export interface Product {
    id: string;
    name: string;
    expire_date: Date;
    amount: number;
    tags: string[];
    categoryId: string;
}

export interface NewProduct {
    name: string;
    expire_date: Date;
    amount: number;
    tags: string[];
    categoryId: string;
}

export interface ApiProduct {
    id: string;
    name: string;
    expire_date: string;
    amount: number;
    tags: string[];
    categoryId: string;
}