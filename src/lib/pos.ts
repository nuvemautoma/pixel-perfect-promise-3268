export type Product = { id: number; name: string; category: string; price: number; weight: boolean; photo: number; stock: number };
export const products: Product[] = [
 { id: 1, name: 'Sorvete de chocolate', category: 'Sorvetes', price: 59.9, weight: true, photo: 0, stock: 18 },
 { id: 2, name: 'Sorvete de morango', category: 'Sorvetes', price: 59.9, weight: true, photo: 1, stock: 14 },
 { id: 3, name: 'Açaí tradicional', category: 'Açaí', price: 18, weight: false, photo: 2, stock: 32 },
 { id: 4, name: 'Pão francês', category: 'Padaria', price: 16.9, weight: true, photo: 3, stock: 12 },
 { id: 5, name: 'Pão de queijo', category: 'Padaria', price: 4.5, weight: false, photo: 4, stock: 48 },
 { id: 6, name: 'Coxinha de frango', category: 'Salgados', price: 7, weight: false, photo: 5, stock: 24 },
 { id: 7, name: 'Pastel de queijo', category: 'Salgados', price: 8, weight: false, photo: 6, stock: 18 },
 { id: 8, name: 'Café espresso', category: 'Bebidas', price: 5, weight: false, photo: 7, stock: 60 },
 { id: 9, name: 'Refrigerante lata', category: 'Bebidas', price: 6, weight: false, photo: 8, stock: 36 },
 { id: 10, name: 'Milk-shake de chocolate', category: 'Sorvetes', price: 16, weight: false, photo: 9, stock: 20 },
];
export type CartItem = { product: Product; quantity: number };
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export function totals(items: CartItem[], discount: number) {
 const subtotal = Math.round(items.reduce((sum, item) => sum + item.product.price * item.quantity, 0) * 100) / 100;
 const appliedDiscount = Math.min(subtotal, Math.max(0, Number.isFinite(discount) ? discount : 0));
 return { subtotal, discount: appliedDiscount, total: Math.round((subtotal - appliedDiscount) * 100) / 100 };
}
