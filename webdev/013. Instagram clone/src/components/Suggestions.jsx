import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { suggestions } from '../data.js';

export default function Suggestions() {
  return (
    <>
      <h2 className="suggestions-title">Suggested for you</h2>
      <ul className="list-unstyled mb-0">
        {suggestions.map(({ id, username }) => (
          <li key={id} className="user-row suggestion">
            <FontAwesomeIcon icon={faUser} />
            <span>{username}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
