export interface Product {
    id: number;
    name: string;
    expire_date: Date;
    amount: number;
    tags: string[];
    categoryId: number;
}

export interface NewProduct {
    name: string;
    expire_date: Date;
    amount: number;
    tags: string[];
    categoryId: number;
}
