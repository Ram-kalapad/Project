import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const user = await api.login({ email, password });
      
      if (user.status === 'pending') {
        setError('Your account is pending admin approval.');
      } else if (user.status === 'rejected') {
        setError('Your account registration was rejected.');
      } else {
        login({ id: user._id, role: user.role, email: user.email });
      }
    } catch (err) {
      setError('Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: 'var(--bg-color)' }}>
      <div className="stat-card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Library Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        {error && <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
        
        <div style={{ marginTop: '2rem', textAlign: 'left', fontSize: '0.9rem' }}>
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin@example.com / admin</p>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Link to="/signup" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500' }}>
            New Student? Sign up here
          </Link>
        </div>
      </div>
    </div>
  );
}
