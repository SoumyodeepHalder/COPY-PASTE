import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { navItems } from '../data.js';

// Phone-only navigation bar
export default function BottomNav({ activePage, onNavigate }) {
  return (
    <nav className="bottom-nav fixed-bottom d-flex d-md-none">
      {navItems.map(({ label, icon }) => (
        <button
          key={label}
          type="button"
          className={`btn-plain flex-fill ${activePage === label ? 'active' : ''}`}
          aria-label={label}
          aria-current={activePage === label ? 'page' : undefined}
          onClick={() => onNavigate(label)}
        >
          <FontAwesomeIcon icon={icon} />
        </button>
      ))}
    </nav>
  );
}
