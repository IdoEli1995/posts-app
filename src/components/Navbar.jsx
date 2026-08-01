import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Posts App</Link>
      <Link to="/add-post" className="navbar-link">+ פוסט חדש</Link>
    </nav>
  );
}

export default Navbar;
