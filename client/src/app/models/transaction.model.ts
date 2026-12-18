export interface Transaction{
    id:number;
    type:TransactionMethod;
    amount:number;
    date:string;
    categoryId:number;
    note?:string
}

export type TransactionMethod = 'income' | 'expense';

const test: Transaction={
    id:1,
    type:"income",
    amount:123,
    date:"2026-12-18",
    categoryId:1,
    note:""

}