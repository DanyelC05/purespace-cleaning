import { useState } from 'react';
import { Icon } from './Icon';

const links = [
  { label: 'Our approach', href: '#approach' },
  { label: 'Services', href: '#services' },
  { label: 'A few questions', href: '#faq' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="PureSpace Cleaning home">
        <span className="wordmark-icon"><Icon name="spark" size={22} /></span>
        <span className="wordmark-type">pure<span>space</span><small>HOME CLEANING · DUBLIN</small></span>
      </a>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
      </nav>
      <a className="header-cta" href="#enquire">Let’s talk <Icon name="arrow" size={17} /></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
    </header>
  );
}
