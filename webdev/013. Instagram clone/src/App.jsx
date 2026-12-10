import { useState } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Feed from './components/Feed.jsx';
import Suggestions from './components/Suggestions.jsx';
import BottomNav from './components/BottomNav.jsx';
import { initialPosts } from './data.js';

export default function App() {
  const [activePage, setActivePage] = useState('Home');
  const [posts, setPosts] = useState(initialPosts);

  // Flips the "liked" or "saved" flag on one post
  const togglePost = (id, field) =>
    setPosts((current) =>
      current.map((post) => (post.id === id ? { ...post, [field]: !post[field] } : post))
    );

  const goTo = (page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Header onNavigate={goTo} />
      <div className="app-layout">
        <Sidebar activePage={activePage} onNavigate={goTo} />
        <Feed activePage={activePage} posts={posts} onToggle={togglePost} />
        <aside className="side-panel right-panel d-none d-lg-block">
          <Suggestions />
        </aside>
      </div>
      <BottomNav activePage={activePage} onNavigate={goTo} />
    </>
  );
}
