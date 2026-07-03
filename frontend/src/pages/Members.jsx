import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Members() {
  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    try {
      const data = await api.getMembers();
      setMembers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this member and their login account?')) {
      try {
        await api.deleteMember(id);
        fetchMembers();
      } catch (err) {
        console.error(err);
        alert('Failed to delete member');
      }
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await api.toggleMemberStatus(id);
      fetchMembers();
    } catch (err) {
      console.error(err);
      alert('Failed to update member status');
    }
  };

  return (
    <div className="container">
      <h2>Registered Members</h2>
      <table style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.length === 0 ? (
            <tr><td colSpan="6" style={{ textAlign: 'center' }}>No members registered yet.</td></tr>
          ) : (
            members.map(member => {
              const isSuspended = member.userId && member.userId.status === 'suspended';
              return (
                <tr key={member._id}>
                  <td>{member.name}</td>
                  <td>{member.rollNumber}</td>
                  <td>{member.phone}</td>
                  <td>
                    <span style={{ 
                      padding: '0.2rem 0.5rem', 
                      borderRadius: '4px', 
                      backgroundColor: isSuspended ? '#FEE2E2' : '#D1FAE5',
                      color: isSuspended ? '#DC2626' : '#059669',
                      fontSize: '0.85rem'
                    }}>
                      {isSuspended ? 'Suspended' : 'Active'}
                    </span>
                  </td>
                  <td>{new Date(member.createdAt).toLocaleDateString()}</td>
                  <td className="action-buttons">
                    <button 
                      className="btn" 
                      style={{ backgroundColor: isSuspended ? '#10B981' : '#F59E0B' }} 
                      onClick={() => handleToggleStatus(member._id)}
                    >
                      {isSuspended ? 'Activate' : 'Suspend'}
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleDelete(member._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
