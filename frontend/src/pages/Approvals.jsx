import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Approvals() {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [pendingIssues, setPendingIssues] = useState([]);

  const loadData = async () => {
    try {
      const users = await api.getPendingUsers();
      setPendingUsers(users);

      const issues = await api.getIssues();
      setPendingIssues(issues.filter(i => i.status === 'pending'));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUserApproval = async (id, status) => {
    await api.updateUserStatus(id, status);
    loadData();
  };

  const handleIssueApproval = async (id, approve) => {
    if (approve) {
      await api.approveIssue(id);
    } else {
      await api.rejectIssue(id);
    }
    loadData();
  };

  return (
    <div className="container">
      <h2>Pending Approvals</h2>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Student Registrations</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pendingUsers.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No pending registrations.</td></tr>
          ) : (
            pendingUsers.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="action-buttons">
                  <button className="btn" style={{ backgroundColor: '#10B981' }} onClick={() => handleUserApproval(u._id, 'approved')}>Approve</button>
                  <button className="btn btn-danger" onClick={() => handleUserApproval(u._id, 'rejected')}>Reject</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h3 style={{ marginTop: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Book Issue Requests</h3>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Book Title</th>
            <th>Request Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pendingIssues.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No pending book requests.</td></tr>
          ) : (
            pendingIssues.map(issue => (
              <tr key={issue._id}>
                <td>{issue.memberId ? issue.memberId.name : 'Unknown'}</td>
                <td>{issue.bookId ? issue.bookId.title : 'Unknown'}</td>
                <td>{new Date(issue.requestDate).toLocaleDateString()}</td>
                <td className="action-buttons">
                  <button className="btn" style={{ backgroundColor: '#10B981' }} onClick={() => handleIssueApproval(issue._id, true)}>Approve</button>
                  <button className="btn btn-danger" onClick={() => handleIssueApproval(issue._id, false)}>Reject</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
