
// import { ArrowUpRight, Menu, X } from 'lucide-react';
// import { useState } from 'react';

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const links = [
//     { label: 'Home', href: '#home' },
//     { label: 'About', href: '#about' },
//     { label: 'Services', href: '#services' },
//     { label: 'Technology', href: '#technology' },
//     { label: 'Training', href: '#training' },
//     { label: 'Engagement', href: '#engagement' },
//   ];

//   return (
//     <header className="navbar">
//       <a href="#home" className="brand">
//         <span className="brand-icon">IT</span>
//         <span className="brand-name">
//           IT GURU <strong>EXPERT</strong>
//           <small>TECHNOLOGY • TRAINING • CONSULTING</small>
//         </span>
//       </a>

//       <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
//         {links.map((link) => (
//           <a
//             key={link.label}
//             href={link.href}
//             onClick={() => setMenuOpen(false)}
//           >
//             {link.label}
//           </a>
//         ))}

//         <a
//           href="#contact"
//           className="nav-cta"
//           onClick={() => setMenuOpen(false)}
//         >
//           Let's Talk <ArrowUpRight size={16} />
//         </a>
//       </nav>

//       <button
//         className="menu-toggle"
//         onClick={() => setMenuOpen(!menuOpen)}
//         aria-label="Toggle navigation"
//       >
//         {menuOpen ? <X /> : <Menu />}
//       </button>
//     </header>
//   );
// }




import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Services', href: '#services' },
  { label: 'Technology', href: '#technology' },
  { label: 'Training', href: '#training' },
  { label: 'Engagement', href: '#engagement' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a
        href="#home"
        className="brand"
        onClick={() => setMenuOpen(false)}
        aria-label="IT Guru Expert Home"
      >
        <div className="brand-icon">
          <span>IT</span>
        </div>

        <div className="brand-name">
          <strong>IT GURU EXPERT</strong>
          {/* <span> TECHNOLOGY • TRAINING • CONSULTING</span> */}
            <small>TECHNOLOGY • TRAINING • CONSULTING</small>
        </div>
      </a>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navigationLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="mobile-contact-link"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <a href="#contact" className="nav-cta">
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        type="button"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

export default Navbar;
