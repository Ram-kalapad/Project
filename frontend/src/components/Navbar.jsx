import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Smart Library Management System</Link>
      </div>
      <ul className="nav-links">
        {user.role === 'admin' ? (
          <>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/members">Members</Link></li>
            <li><Link to="/approvals">Approvals</Link></li>
            <li><Link to="/return">Return Book</Link></li>
            <li><Link to="/logs">Logs</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/">My Dashboard</Link></li>
            <li><Link to="/books">Browse Books</Link></li>
          </>
        )}
        <li><a href="#" onClick={handleLogout}>Logout</a></li>
      </ul>
    </nav>
  );
}
