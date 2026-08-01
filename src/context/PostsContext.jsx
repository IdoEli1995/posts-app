import { useState, useEffect } from 'react';
import { PostsContext } from './PostsContextDefinition';
import { fetchPosts, createPost } from '../api/posts';

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const addPost = async (newPost) => {
    const created = await createPost(newPost);
    // JSONPlaceholder doesn't persist new posts, so we generate a local id
    // and add it to the front of the list ourselves.
    const postWithId = { ...created, id: Math.max(...posts.map((p) => p.id), 0) + 1 };
    setPosts((prev) => [postWithId, ...prev]);
  };

  return (
    <PostsContext.Provider value={{ posts, loading, error, addPost }}>
      {children}
    </PostsContext.Provider>
  );
}
