import DirectionIcon from '../ui/DirectionIcon';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { navigation } from '../../data/content';
import { services } from '../../data/services';
import { toolLinks } from '../simulators/model';

function Chevron() {
  return <svg className="cz-chevron" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Brand() {
  return <span className="carzone-wordmark">CARZONE<small>LUXURY GARAGE</small></span>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const dropdownButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(previous => window.scrollY > (previous ? 16 : 64));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => { setOpen(false); setDropdown(null); }, [location]);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false); setDropdown(null);
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  return <header ref={header} className={'header_section' + (scrolled ? ' carzone-is-scrolled' : '')}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setDropdown(null); setOpen(false);
      }
    }}
    onKeyDown={event => {
      if (event.key !== 'Escape') return;
      if (dropdown) { dropdownButtons.current[dropdown]?.focus(); setDropdown(null); }
      else if (open) { toggle.current?.focus(); setOpen(false); }
    }}>
    <div className="container"><nav className="navbar custom_nav-container" aria-label="Ana menü">
      <Link to="/" className="mobile-brand" aria-label="Carzone ana sayfa"><Brand /></Link>
      <button type="button" className="mobile-ppf-link" aria-controls="cz-subnav-tools" aria-expanded={open && dropdown === 'tools'}
        onClick={() => { setOpen(true); setDropdown(dropdown === 'tools' && open ? null : 'tools'); }}>
        <span>ARAÇLAR</span><Chevron />
      </button>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navbarSupportedContent"
        aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => { setOpen(!open); setDropdown(null); }}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      <div id="navbarSupportedContent" className={open ? 'navigation is-open' : 'navigation'}><ul className="navbar-nav">
        {navigation.map(([url, label], index) => {
          const group = url === '/hizmetler' ? 'services' : url === '/araclar' ? 'tools' : null;
          const expanded = dropdown === group;
          const active = group && location.pathname.startsWith(url);
          const items = group === 'services'
            ? [{ to: '/hizmetler', title: 'Tüm hizmetler' }, ...services.map(s => ({ to: '/hizmetler/' + s.id, title: s.name }))]
            : [{ to: '/araclar', title: 'Tüm seçim araçları' }, ...toolLinks];
          return <Fragment key={url}>{index === 4 && <li className="cz-brand-slot"><Link to="/" className="cz-center-brand desktop-brand" aria-label="Carzone ana sayfa"><Brand /></Link></li>}<li className={'nav-item' + (group ? ' cz-nav-group' : '')} key={url}>
            {group ? <>
              <button type="button" ref={node => { dropdownButtons.current[group] = node; }} className={'nav-link cz-nav-trigger' + (active ? ' active' : '')}
                aria-expanded={expanded} aria-controls={'cz-subnav-' + group} onClick={() => setDropdown(expanded ? null : group)}>
                {label}<Chevron />
              </button>
              <ul id={'cz-subnav-' + group} className="cz-subnav" hidden={!expanded} aria-label={label}>
                {items.map(item => <li key={item.to}><NavLink to={item.to} end className={({ isActive }) => isActive ? 'is-current' : ''}>{item.title}<span aria-hidden="true"><DirectionIcon direction="right"/></span></NavLink></li>)}
              </ul>
            </> : <NavLink to={url} end={url === '/'} className={({ isActive }) => 'nav-link ' + (isActive ? 'active' : '')}>{label}</NavLink>}
          </li></Fragment>;
        })}
      </ul></div>
    </nav></div>
  </header>;
}
