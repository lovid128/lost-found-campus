import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const items = useStore((s) => s.items);
  const lostCount = items.filter((i) => i.status === 'lost').length;
  const foundCount = items.filter((i) => i.status === 'found').length;

  const links = [
    { to: '/', label: '홈' },
    { to: '/items', label: '분실/습득 목록' },
    { to: '/register', label: '등록하기' },
    { to: '/match', label: '매칭 센터' },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">🔍</span>
        <span className="brand-text">캠퍼스 분실물</span>
      </Link>
      <div className="navbar-links">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="navbar-stats">
        <span className="stat lost">분실 {lostCount}</span>
        <span className="stat found">습득 {foundCount}</span>
      </div>
    </nav>
  );
}
