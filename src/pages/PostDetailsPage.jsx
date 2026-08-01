import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPost, fetchComments } from '../api/posts';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function PostDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([fetchPost(id), fetchComments(id)])
      .then(([postData, commentsData]) => {
        setPost(postData);
        setComments(commentsData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="post-details-page">
      <Link to="/" className="back-link">← חזרה לפוסטים</Link>

      <h1>{post.title}</h1>
      <p className="post-body">{post.body}</p>

      <h2>תגובות</h2>
      <ul className="comments-list">
        {comments.map((comment) => (
          <li key={comment.id} className="comment-item">
            <strong>{comment.name}</strong>
            <span className="comment-email">{comment.email}</span>
            <p>{comment.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostDetailsPage;
