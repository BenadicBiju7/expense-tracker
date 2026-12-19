export interface Transaction{
    id:number;
    type:TransactionType;
    amount:number;
    date:string;
    categoryId:number;
    note?:string;
}

export type TransactionType = 'income' | 'expense';