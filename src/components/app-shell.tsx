import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ShoppingBasket, ReceiptText, Wallet, Package, Boxes, BadgePercent, Heart, ChartNoAxesCombined, Plug, UsersRound, Settings2, LogOut, PanelLeftClose, PanelLeftOpen, ChevronDown, Bell, CircleHelp, LockKeyhole, CalendarDays, Monitor } from 'lucide-react';
import { Brand, Modal } from './shared';
import { useStore } from './store';
export const navigation = [
 {slug: '', title: 'PDV', icon: ShoppingBasket}, {slug: 'comandas', title: 'Comandas', icon: ReceiptText}, {slug: 'caixa', title: 'Caixa', icon: Wallet}, {slug: 'produtos', title: 'Produtos', icon: Package}, {slug: 'estoque', title: 'Estoque', icon: Boxes}, {slug: 'descontos', title: 'Descontos', icon: BadgePercent}, {slug: 'fidelidade', title: 'Fidelidade', icon: Heart}, {slug: 'relatorios', title: 'Relatórios', icon: ChartNoAxesCombined}, {slug: 'integracoes', title: 'Integrações', icon: Plug}, {slug: 'usuarios', title: 'Usuários e permissões', icon: UsersRound}, {slug: 'configuracoes', title: 'Configurações', icon: Settings2},
];
export function AppShell({children}: {children: ReactNode}) {
 const pathname = useRouterState({select: s => s.location.pathname});
 const [collapsed, setCollapsed] = useState(false); const [help, setHelp] = useState(false); const [notice, setNotice] = useState(false);
 const store = useStore();
 const sidebarRef = useRef<HTMLElement>(null);
 const menuRef = useRef<HTMLElement>(null);
 useEffect(() => {
  const sidebar = sidebarRef.current;
  const menu = menuRef.current;
  if (!sidebar || !menu) return;
  const scrollMenu = (event: WheelEvent) => {
   if (event.ctrlKey || event.deltaY === 0) return;
   event.preventDefault();
   const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? menu.clientHeight : 1;
   menu.scrollTop += event.deltaY * unit;
  };
  sidebar.addEventListener('wheel', scrollMenu, { passive: false });
  return () => sidebar.removeEventListener('wheel', scrollMenu);
 }, [pathname === '/login']);
 if (pathname === '/login') return children;
 const current = navigation.find(n => pathname === `/${n.slug}`)?.title ?? 'PDV';
 return <div className={`app-layout ${collapsed ? 'collapsed' : ''} ${pathname === '/' ? 'pos-layout' : ''}`}><aside className="sidebar" ref={sidebarRef}><Link to="/" aria-label="Soft & Sabor — início"><Brand small/></Link><div className="store-label"><span/>UNIDADE PRINCIPAL</div><div className="nav-caption">OPERAÇÃO</div><nav aria-label="Menu principal" ref={menuRef} tabIndex={0}>{navigation.map((n, index) => <div key={n.slug}>{index === 8 && <div className="nav-caption management-caption">ADMINISTRAÇÃO</div>}<Link to={n.slug ? '/$area' : '/'} {...(n.slug ? {params: {area: n.slug}} : {})} className={`nav-link ${pathname === `/${n.slug}` ? 'active' : ''}`} title={n.title}><n.icon size={19} strokeWidth={1.65}/><span>{n.title}</span>{['comandas','fidelidade'].includes(n.slug) && <span className="nav-dot"/>}{n.slug === 'integracoes' && <LockKeyhole className="nav-lock" size={12}/>}</Link></div>)}</nav><div className="sidebar-bottom"><div className="help-box"><CircleHelp size={20}/><div><strong>Precisa de uma mão?</strong><button onClick={() => setHelp(true)}>Central de ajuda ↗</button></div></div><div className="user-block"><div className="avatar">AM</div><div><strong>Ana Martins</strong><small>Administradora</small></div><Link to="/$area" params={{area:'login'}} aria-label="Sair" title="Sair"><LogOut size={17}/></Link></div></div></aside><div className="app-main"><header className="topbar"><div className="breadcrumb"><button className="icon-button" aria-label="Recolher menu" onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={19}/> : <PanelLeftClose size={19}/>}</button><span>Soft & Sabor</span><span className="slash">/</span><strong>{current}</strong></div><div className="top-actions"><span className="demo-pill"><Monitor size={13}/> Modo demonstração</span><span className="date"><CalendarDays size={14}/> 01 jan. 2027</span><button className="icon-button notification" aria-label="Notificações" onClick={() => setNotice(true)}><Bell size={18}/><i/></button></div></header><main>{children}</main><footer className="app-footer"><span className="developer-credit"><span>{store.footer}</span><span className="made-with-love">Feito com amor <Heart size={15} aria-label="Coração"/></span></span><span><span className="connection-dot"/> Ambiente de demonstração <span className="footer-divider">|</span> v1.0.0</span></footer></div><Modal title="Central de ajuda" open={help} onClose={() => setHelp(false)}><div className="info-box">Escolha um produto para adicioná-lo à venda. Produtos por peso permitem informar o peso manualmente. Use Configurações para ativar os módulos. Os dados são fictícios e serão reiniciados ao recarregar.</div></Modal><Modal title="Notificações" open={notice} onClose={() => setNotice(false)}><div className="info-box">Bem-vinda à Soft & Sabor! Sua demonstração está pronta. As integrações e a nota fiscal serão configuradas em uma etapa futura.</div></Modal></div>;
}
