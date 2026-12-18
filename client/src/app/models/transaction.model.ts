export interface Transaction{
    id:number;
    type:TransactionMethod;
    amount:number;
    date:string;
    categoryId:number;
    note?:string;
}

export type TransactionMethod = 'income' | 'expense';