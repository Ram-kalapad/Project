import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Return() {
  const [issuedBooks, setIssuedBooks] = useState([]);

  const loadData = async () => {
    try {
      const issues = await api.getIssues();
      setIssuedBooks(issues.filter(i => i.status === 'issued'));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);
  const handleReturn = async (id, dueDate) => {
    const today = new Date();
    let lateFine = 0;
    
    if (dueDate) {
      const due = new Date(dueDate);
      if (!isNaN(due) && today > due) {
        const diffDays = Math.ceil(Math.abs(today - due) / (1000 * 60 * 60 * 24));
        lateFine = diffDays * 50; // 50rs per day
      }
    }

    const damageFineInput = prompt('Enter damage fine amount (if any):\nLeave blank or enter 0 for no damage fine.', '0');
    if (damageFineInput === null) return; // User cancelled

    const damageFine = parseInt(damageFineInput) || 0;
    const totalFine = lateFine + damageFine;

    let confirmMsg = `Process return?`;
    if (lateFine > 0) confirmMsg += `\nLate fine: ₹${lateFine}`;
    if (damageFine > 0) confirmMsg += `\nDamage fine: ₹${damageFine}`;
    if (totalFine > 0) confirmMsg += `\nTotal fine to collect: ₹${totalFine}`;

    if (confirm(confirmMsg)) {
      await api.returnBook(id, totalFine);
      loadData();
    }
  };

  return (
    <div className="container">
      <h2>Process Returns</h2>
      <table style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Book Title</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {issuedBooks.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No books currently issued.</td></tr>
          ) : (
            issuedBooks.map(issue => (
              <tr key={issue._id}>
                <td>{issue.memberId ? issue.memberId.name : 'Unknown'}</td>
                <td>{issue.bookId ? issue.bookId.title : 'Unknown'}</td>
                <td>{new Date(issue.issueDate).toLocaleDateString()}</td>
                <td>{new Date(issue.dueDate).toLocaleDateString()}</td>
                <td>
                  <button className="btn" style={{ backgroundColor: '#3B82F6' }} onClick={() => handleReturn(issue._id, issue.dueDate)}>
                    Return Book
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
