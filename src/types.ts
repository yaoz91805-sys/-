export type Category='transportation'|'food'|'extra';
export interface Expense{id:string;amount:number;category:Category;subcategory:string;date:string;time:string;note:string;isWorkday:boolean;createdAt:string;updatedAt:string}
export interface QuickAdd{id:string;label:string;amount:number;category:Category;subcategory:string}
export interface Settings{budget:number;workdays:number[];theme:'light'|'dark'|'system';subcategories:Record<Category,string[]>}
export interface Store{version:number;expenses:Expense[];quickAdds:QuickAdd[];settings:Settings}
