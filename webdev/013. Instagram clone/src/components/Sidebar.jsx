import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { navItems } from '../data.js';

// Tablet: icons only. Desktop: icons + labels. Hidden on phones.
export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="side-panel left-panel d-none d-md-block">
      <nav className="nav flex-column">
        {navItems.map(({ label, icon }) => (
          <button
            key={label}
            type="button"
            className={`btn-plain nav-item-btn ${activePage === label ? 'active' : ''}`}
            aria-label={label}
            aria-current={activePage === label ? 'page' : undefined}
            title={label}
            onClick={() => onNavigate(label)}
          >
            <FontAwesomeIcon icon={icon} className="nav-icon" fixedWidth />
            <span className="d-none d-lg-inline">{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
