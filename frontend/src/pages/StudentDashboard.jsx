import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';

export default function StudentDashboard() {
  const { user } = useContext(AuthContext);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [memberId, setMemberId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const members = await api.getMembers();
      const member = members.find(m => 
        (m.userId && m.userId._id === user.userId) || m.userId === user.userId
      );
      
      if (member) {
        setMemberId(member._id);
        
        const issues = await api.getIssues();
        const memberIssues = issues.filter(i => i.memberId && i.memberId._id === member._id && i.status === 'issued');
        
        const enrichedIssues = memberIssues.map(issue => {
          let fine = 0;
          if (issue.dueDate) {
            const dueDate = new Date(issue.dueDate);
            const today = new Date();
            if (!isNaN(dueDate) && today > dueDate) {
              const diffDays = Math.ceil(Math.abs(today - dueDate) / (1000 * 60 * 60 * 24));
              fine = diffDays * 50;
            }
          }

          return {
            ...issue,
            bookTitle: issue.bookId ? issue.bookId.title : 'Unknown',
            fine
          };
        });
        
        setBorrowedBooks(enrichedIssues);

        const recommendedBooks = await api.getRecommendationsForMember(member._id);
        setRecommendations(recommendedBooks);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleRequest = async (bookId) => {
    if (memberId) {
      try {
        await api.requestIssue(memberId, bookId);
        alert('Book requested successfully! Awaiting admin approval.');
        loadData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div className="container">Loading dashboard...</div>;

  return (
    <div className="container">
      <h2>Welcome, {user.email}</h2>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>My Borrowed Books</h3>
      <table>
        <thead>
          <tr>
            <th>Book Title</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Fine (₹50/day late)</th>
          </tr>
        </thead>
        <tbody>
          {borrowedBooks.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>You have no borrowed books.</td></tr>
          ) : (
            borrowedBooks.map(b => (
              <tr key={b._id}>
                <td>{b.bookTitle}</td>
                <td>{new Date(b.issueDate).toLocaleDateString()}</td>
                <td>{new Date(b.dueDate).toLocaleDateString()}</td>
                <td style={{ color: b.fine > 0 ? 'red' : 'green', fontWeight: 'bold' }}>
                  {b.fine > 0 ? `₹${b.fine}` : 'No fine'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h3 style={{ marginTop: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
        ✨ Smart Recommendations for You
      </h3>
      <p style={{ marginBottom: '1rem', color: '#666' }}>
        Based on the categories of books you've read, you might like these:
      </p>
      
      <div className="dashboard-grid">
        {recommendations.length === 0 ? (
          <p>Borrow more books to get personalized recommendations!</p>
        ) : (
          recommendations.map(book => (
            <div key={book._id} className="stat-card" style={{ textAlign: 'left' }}>
              <h4 style={{ color: 'var(--primary-color)' }}>{book.title}</h4>
              <p style={{ fontSize: '0.9rem', color: '#555', margin: '0.5rem 0' }}>By {book.author}</p>
              <p style={{ fontSize: '0.8rem', backgroundColor: '#E5E7EB', padding: '0.2rem 0.5rem', borderRadius: '4px', display: 'inline-block', marginBottom: '1rem' }}>
                {book.category}
              </p>
              <br />
              <button className="btn" style={{ width: '100%', backgroundColor: '#10B981' }} onClick={() => handleRequest(book._id)}>
                Request Book
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
