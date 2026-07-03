import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ books: 0, members: 0, issued: 0, available: 0 });
  const [borrowers, setBorrowers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const books = await api.getBooks();
        const members = await api.getMembers();
        const issues = await api.getIssues();
        
        const activeIssues = issues.filter(i => i.status === 'issued');
        
        let available = 0;
        books.forEach(b => available += b.quantity);

        setStats({
          books: books.length,
          members: members.length,
          issued: activeIssues.length,
          available
        });

        const enrichedBorrowers = activeIssues.map(issue => {
          return {
            ...issue,
            memberName: issue.memberId ? issue.memberId.name : 'Unknown',
            bookTitle: issue.bookId ? issue.bookId.title : 'Unknown'
          };
        });

        setBorrowers(enrichedBorrowers);
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      
      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Books</h3>
          <div className="stat-value">{stats.books}</div>
        </div>
        <div className="stat-card">
          <h3>Total Members</h3>
          <div className="stat-value">{stats.members}</div>
        </div>
        <div className="stat-card">
          <h3>Books Issued</h3>
          <div className="stat-value">{stats.issued}</div>
        </div>
        <div className="stat-card">
          <h3>Books Available</h3>
          <div className="stat-value">{stats.available}</div>
        </div>
      </div>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Current Borrowers</h3>
      <table>
        <thead>
          <tr>
            <th>Member</th>
            <th>Book</th>
            <th>Issue Date</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {borrowers.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No books currently borrowed.</td></tr>
          ) : (
            borrowers.map(b => (
              <tr key={b._id}>
                <td>{b.memberName}</td>
                <td>{b.bookTitle}</td>
                <td>{new Date(b.issueDate).toLocaleDateString()}</td>
                <td>{new Date(b.dueDate).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
