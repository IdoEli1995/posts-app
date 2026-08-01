import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePosts } from '../context/PostsContextDefinition';
import { fetchComments } from '../api/posts';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function CommentsSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    fetchComments(postId)
      .then((data) => {
        if (isMounted) setComments(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [postId]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <ul className="comments-list">
      {comments.map((comment) => (
        <li key={comment.id} className="comment-item">
          <strong>{comment.name}</strong>
          <span className="comment-email">{comment.email}</span>
          <p>{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}

function PostDetailsPage() {
  const { id } = useParams();
  const { posts, loading: postsLoading } = usePosts();

  const post = posts.find((p) => String(p.id) === id);

  if (postsLoading) return <Loading />;
  if (!post) return <ErrorMessage message="הפוסט לא נמצא." />;

  return (
    <div className="post-details-page">
      <Link to="/" className="back-link">← חזרה לפוסטים</Link>

      <h1>{post.title}</h1>
      <p className="post-body">{post.body}</p>

      <h2>תגובות</h2>
      <CommentsSection key={id} postId={id} />
    </div>
  );
}

export default PostDetailsPage;
