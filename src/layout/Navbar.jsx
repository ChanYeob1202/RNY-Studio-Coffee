import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi';
import Order from '../components/order/Order';

const links = { home: 'Home', about: 'Our Story', gallery: 'Gallery', location: 'Visit Us', contact: 'Contact' };

export function Logo() {
  return <a href="#home" className="logo">RNY<span>Coffee Studio</span></a>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef(null);
  useEffect(() => {
    const sections = Object.keys(links).map(id => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(el => el.getBoundingClientRect().top <= 135).pop();
      setActive(atEnd ? 'contact' : current?.id || 'home');
    }
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <header onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }} onKeyDown={e => {
    if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); }
  }} onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
    <div className="wrap bar">
      <Logo />
      <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="links"
        aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
        {open ? <FiX/> : <FiMenu/>}
      </button>
      <nav id="links" className={open ? 'expanded' : ''}>
        {Object.entries(links).map(([id, title]) =>
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{title}</a>
        )}
      </nav>
      <Order placement="navbar" label="navbar_order"><FiShoppingBag/>Order Online</Order>
    </div>
  </header>;
}
