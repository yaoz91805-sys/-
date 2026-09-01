import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {defaults,isWorkday} from './data'; import type {Expense,QuickAdd,Settings,Store} from './types';
const KEY='workbuddy-v1';
interface API{store:Store;saveExpense:(e:Omit<Expense,'id'|'createdAt'|'updatedAt'|'isWorkday'>,id?:string)=>void;deleteExpense:(id:string)=>void;setSettings:(s:Settings)=>void;setQuickAdds:(q:QuickAdd[])=>void}
const C=createContext<API|null>(null);
export function StoreProvider({children}:{children:ReactNode}){const [store,setStore]=useState<Store>(()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'null')}}catch{return defaults}});useEffect(()=>localStorage.setItem(KEY,JSON.stringify(store)),[store]);
 const api=useMemo<API>(()=>({store,saveExpense:(x,id)=>setStore(s=>{const now=new Date().toISOString();const e:Expense={...x,id:id||crypto.randomUUID(),isWorkday:isWorkday(x.date,s.settings.workdays),createdAt:id?(s.expenses.find(v=>v.id===id)?.createdAt||now):now,updatedAt:now};return {...s,expenses:id?s.expenses.map(v=>v.id===id?e:v):[e,...s.expenses]}}),deleteExpense:id=>setStore(s=>({...s,expenses:s.expenses.filter(e=>e.id!==id)})),setSettings:settings=>setStore(s=>({...s,settings,expenses:s.expenses.map(e=>({...e,isWorkday:isWorkday(e.date,settings.workdays)}))})),setQuickAdds:quickAdds=>setStore(s=>({...s,quickAdds}))}),[store]);return <C.Provider value={api}>{children}</C.Provider>}
export const useStore=()=>{const v=useContext(C);if(!v)throw Error('StoreProvider missing');return v};
