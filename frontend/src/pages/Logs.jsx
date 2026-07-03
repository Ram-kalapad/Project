import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function Logs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await api.getLogs();
        setLogs(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>System Logs</h2>
        <button className="btn" onClick={() => window.print()}>Print Logs</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>Action</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.length === 0 ? (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No system logs found.</td></tr>
          ) : (
            logs.map(log => (
              <tr key={log._id}>
                <td>{new Date(log.date).toLocaleString()}</td>
                <td><span style={{ fontWeight: '500', color: 'var(--primary-color)' }}>{log.action}</span></td>
                <td>{log.details}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
