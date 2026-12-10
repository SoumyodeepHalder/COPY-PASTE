import PostCard from './PostCard.jsx';
import Suggestions from './Suggestions.jsx';

export default function Feed({ activePage, posts, onToggle }) {
  let visiblePosts = [];
  let emptyMessage = `The ${activePage} page is not built yet.`;

  if (activePage === 'Home') {
    visiblePosts = posts;
    emptyMessage = 'No posts yet.';
  } else if (activePage === 'Liked') {
    visiblePosts = posts.filter((post) => post.liked);
    emptyMessage = 'Posts you like will show up here.';
  } else if (activePage === 'Saved') {
    visiblePosts = posts.filter((post) => post.saved);
    emptyMessage = 'Posts you save will show up here.';
  }

  return (
    <main className="feed">
      {visiblePosts.length === 0 ? (
        <p className="text-secondary text-center mt-5">{emptyMessage}</p>
      ) : (
        visiblePosts.map((post) => <PostCard key={post.id} post={post} onToggle={onToggle} />)
      )}

      {/* On tablet and phone the right panel is hidden, so show suggestions here */}
      {activePage === 'Home' && (
        <section className="d-lg-none border-top pt-3 mt-3">
          <Suggestions />
        </section>
      )}
    </main>
  );
}
