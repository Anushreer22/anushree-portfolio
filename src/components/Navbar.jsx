import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header" id="header">
      <div className="header__inner shell">
        <a className="header__brand" href="#top" aria-label="Anushree home">
          <span className="brand-mark">A<span className="text-lime">.</span></span>
          <span className="brand-name">ANUSHREE R<span className="brand-sub"> // DEV</span></span>
        </a>

        <nav className="header__nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="pill pill--lime" href="#contact">
            LET'S TALK <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="pill pill--lime" href="#contact" onClick={() => setOpen(false)}>
            LET'S TALK ↗
          </a>
        </div>
      )}
    </header>
  )
}
