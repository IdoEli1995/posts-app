import { Link } from 'react-router-dom';

function PostCard({ post }) {
  return (
    <Link to={`/post/${post.id}`} className="post-card">
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </Link>
  );
}

export default PostCard;
