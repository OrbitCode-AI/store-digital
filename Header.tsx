import './Header.css';
import { useVar } from 'orbitcode';

interface HeaderProps {
  brandName?: string;
}

function Header({ brandName = 'DigitalHub' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useVar<boolean>('digitalMenuOpen', false);

  return (
    <header className="digital-header">
      <div className="header-container">
        <a href="#" className="brand">
          <span className="brand-icon">⚡</span>
          {brandName}
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <a href="#products">Products</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="header-actions">
          <button className="btn-login">Log In</button>
          <button className="btn-cta">Get Started</button>
        </div>
      </div>
    </header>
  );
}

// Default export renders component in isolation for preview
export default function HeaderPreview() {
  return (
    <div className="preview-container">
      <Header brandName="DigitalPro" />
    </div>
  );
}

export { Header };
