import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContextDefinition';

function NewPostPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError('יש למלא כותרת ותוכן.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await addPost({ title, body, userId: 1 });
      setSuccess(true);
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="new-post-page">
      <h1>הוספת פוסט חדש</h1>

      <form onSubmit={handleSubmit} className="post-form">
        <label htmlFor="title">כותרת</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="body">תוכן</label>
        <textarea
          id="body"
          rows="6"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        {error && <p className="status-message error">{error}</p>}
        {success && <p className="status-message success">הפוסט נוסף בהצלחה!</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'שולח...' : 'הוסף פוסט'}
        </button>
      </form>
    </div>
  );
}

export default NewPostPage;
