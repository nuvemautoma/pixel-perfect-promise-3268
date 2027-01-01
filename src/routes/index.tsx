import { createFileRoute } from '@tanstack/react-router';
import { PosView } from '@/components/pos-view';
export const Route = createFileRoute('/')({
 validateSearch: (search: Record<string, unknown>): {q?: string; category?: string} => ({...(typeof search['q'] === 'string' ? {q: search['q']} : {}), ...(typeof search['category'] === 'string' ? {category: search['category']} : {})}),
 head: () => ({meta:[{title:'PDV | Soft & Sabor'},{name:'description',content:'Ponto de venda da Soft & Sabor — Sorveteria e Salgaderia.'},{property:'og:title',content:'PDV | Soft & Sabor'},{property:'og:description',content:'Um novo sabor, uma nova venda. Sistema interno demonstrativo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: PosView,
});
