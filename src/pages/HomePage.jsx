import { useState, useMemo } from 'react';
import { usePosts } from '../context/PostsContextDefinition';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function HomePage() {
  const { posts, loading, error } = usePosts();
  const [search, setSearch] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="home-page">
      <h1>כל הפוסטים</h1>
      <SearchBar value={search} onChange={setSearch} />

      {filteredPosts.length === 0 ? (
        <p className="status-message">לא נמצאו פוסטים תואמים.</p>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
