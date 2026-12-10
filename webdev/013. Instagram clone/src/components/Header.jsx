import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUser } from '@fortawesome/free-regular-svg-icons';

export default function Header({ onNavigate }) {
  return (
    <header className="app-header navbar fixed-top flex-nowrap">
      <button type="button" className="btn-plain brand" onClick={() => onNavigate('Home')}>
        MyApp
      </button>
      <div className="d-flex gap-3 gap-lg-4">
        <button type="button" className="btn-plain header-icon" aria-label="Notifications">
          <FontAwesomeIcon icon={faBell} />
        </button>
        <button
          type="button"
          className="btn-plain header-icon"
          aria-label="Profile"
          onClick={() => onNavigate('Profile')}
        >
          <FontAwesomeIcon icon={faUser} />
        </button>
      </div>
    </header>
  );
}
