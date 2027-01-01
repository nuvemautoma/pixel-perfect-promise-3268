import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { products, totals } from '@/lib/pos';
import { StoreProvider, useStore } from '@/components/store';

describe('Vendas demonstrativas', () => {
 it('calcula itens por unidade e quantidade', () => {expect(totals([{product: products[4]!, quantity: 2}, {product: products[7]!,quantity:1}],0)).toEqual({subtotal:14,discount:0,total:14});});
 it('calcula uma porção de 250 gramas pelo preço por kg', () => {expect(totals([{product:products[0]!,quantity:0.25}],0).total).toBe(14.98);});
 it('subtrai desconto em reais', () => {expect(totals([{product:products[4]!,quantity:2}],2).total).toBe(7);});
 it('não permite desconto superior ao subtotal', () => {expect(totals([{product:products[4]!,quantity:1}],10)).toEqual({subtotal:4.5,discount:4.5,total:0});});
 it('não aceita desconto negativo', () => {expect(totals([{product:products[4]!,quantity:1}],-2).total).toBe(4.5);});
 it('ativa e desativa os módulos independentemente', () => {
  function Controls() {const store=useStore();return <>{['comandas','fidelidade','integracoes','fiscal'].map(key=><button key={key} onClick={()=>store.toggleModule(key)} aria-pressed={store.modules[key]}>{key}</button>)}</>;}
  render(<StoreProvider><Controls/></StoreProvider>);
  expect(screen.getByRole('button',{name:'comandas'})).toHaveAttribute('aria-pressed','true');
  fireEvent.click(screen.getByRole('button',{name:'comandas'}));
  expect(screen.getByRole('button',{name:'comandas'})).toHaveAttribute('aria-pressed','false');
  expect(screen.getByRole('button',{name:'fidelidade'})).toHaveAttribute('aria-pressed','true');
  for(const name of ['integracoes','fiscal']) {fireEvent.click(screen.getByRole('button',{name}));expect(screen.getByRole('button',{name})).toHaveAttribute('aria-pressed','true');}
  cleanup();
 });
});
