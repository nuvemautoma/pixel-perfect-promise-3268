import { createFileRoute, notFound } from '@tanstack/react-router';
import { ManagementView, LoginView } from '@/components/management-view';
import { navigation } from '@/components/app-shell';
export const Route = createFileRoute('/$area')({
 beforeLoad: ({params}) => {if(params.area !== 'login' && !navigation.some(n => n.slug === params.area)) throw notFound();},
 head: ({params}) => {const title = `${navigation.find(n => n.slug === params.area)?.title ?? 'Acesso'} | Soft & Sabor`;return {meta:[{title},{name:'description',content:'Gestão interna da Soft & Sabor. Demonstração com dados fictícios.'},{property:'og:title',content:title},{property:'og:description',content:'Sorveteria e Salgaderia — gestão com sabor e cuidado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};},
 component: Page,
});
function Page() {const {area} = Route.useParams(); return area === 'login' ? <LoginView/> : <ManagementView area={area}/>;}
