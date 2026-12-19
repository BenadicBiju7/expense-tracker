export interface Category {
    id: number;
    name: string;
    color: string;
    type: CategoryType;
}

export type CategoryType = 'income' | 'expense' | 'both';