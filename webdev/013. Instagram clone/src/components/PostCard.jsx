import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faThumbsUp,
  faBookmark,
  faMessage,
} from '@fortawesome/free-regular-svg-icons';
import {
  faThumbsUp as faThumbsUpSolid,
  faBookmark as faBookmarkSolid,
} from '@fortawesome/free-solid-svg-icons';

export default function PostCard({ post, onToggle }) {
  const { id, username, image, liked, saved } = post;

  return (
    <article className="post">
      <div className="user-row post-user">
        <FontAwesomeIcon icon={faUser} />
        <span>{username}</span>
      </div>

      <img src={image} alt={`Post by ${username}`} className="img-fluid w-100" />

      <div className="post-actions d-flex gap-3 py-2">
        <button
          type="button"
          className="btn-plain"
          aria-label="Like"
          aria-pressed={liked}
          onClick={() => onToggle(id, 'liked')}
        >
          <FontAwesomeIcon icon={liked ? faThumbsUpSolid : faThumbsUp} />
        </button>
        <button type="button" className="btn-plain" aria-label="Comment">
          <FontAwesomeIcon icon={faMessage} />
        </button>
        <button
          type="button"
          className="btn-plain ms-auto"
          aria-label="Save"
          aria-pressed={saved}
          onClick={() => onToggle(id, 'saved')}
        >
          <FontAwesomeIcon icon={saved ? faBookmarkSolid : faBookmark} />
        </button>
      </div>
    </article>
  );
}
