import { createContext, useContext, useState, type ReactNode } from 'react';
import { products, type CartItem, type Product } from '@/lib/pos';
export type Tab = { number: number; items: CartItem[] };
type Store = { cart: CartItem[]; setCart: React.Dispatch<React.SetStateAction<CartItem[]>>; add: (product: Product, quantity?: number) => void; modules: Record<string, boolean>; toggleModule: (key: string) => void; tabs: Tab[]; setTabs: React.Dispatch<React.SetStateAction<Tab[]>>; sales: number; setSales: React.Dispatch<React.SetStateAction<number>>; storeName: string; setStoreName: (name: string) => void; footer: string; setFooter: (value: string) => void };
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
 const [cart, setCart] = useState<CartItem[]>([{ product: products[4]!, quantity: 2 }, { product: products[7]!, quantity: 1 }, { product: products[5]!, quantity: 1 }]);
 const [modules, setModules] = useState<Record<string, boolean>>({ comandas: true, fidelidade: true, integracoes: false, fiscal: false });
 const [tabs, setTabs] = useState<Tab[]>([{number: 12, items: [{product: products[5]!, quantity: 2}, {product: products[8]!, quantity: 1}]}, {number: 15, items: [{product: products[2]!, quantity: 1}]}, {number: 18, items: [{product: products[7]!, quantity: 2}, {product: products[4]!, quantity: 3}]}]);
 const [sales, setSales] = useState(428.5);
 const [storeName, setStoreName] = useState('Soft & Sabor');
 const [footer, setFooter] = useState('Desenvolvido por [NOME DO DESENVOLVEDOR]');
 const add = (product: Product, quantity = 1) => setCart(prev => { const existing = prev.find(i => i.product.id === product.id); return existing ? prev.map(i => i.product.id === product.id ? {...i, quantity: Math.round((i.quantity + quantity) * 1000) / 1000} : i) : [...prev, {product, quantity}]; });
 return <Context.Provider value={{cart, setCart, add, modules, toggleModule: key => setModules(m => ({...m, [key]: !m[key]})), tabs, setTabs, sales, setSales, storeName, setStoreName, footer, setFooter}}>{children}</Context.Provider>;
}
export function useStore() { const store = useContext(Context); if (!store) throw new Error('StoreProvider is required'); return store; }
