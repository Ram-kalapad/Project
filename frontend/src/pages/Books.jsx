import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';

export default function Books() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', category: '', quantity: 1 });

  const fetchBooks = async () => {
    try {
      let allBooks = await api.getBooks();
      if (searchTerm) {
        allBooks = allBooks.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));
      }
      setBooks(allBooks);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [searchTerm]);

  const handleRequest = async (bookId) => {
    try {
      const members = await api.getMembers();
      const member = members.find(m => 
        (m.userId && m.userId._id === user.userId) || m.userId === user.userId
      );
      if (member) {
        await api.requestIssue(member._id, bookId);
        alert('Book requested successfully! Await Admin approval.');
        fetchBooks();
      } else {
        alert('Member profile not found.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await api.addBook(newBook);
      setNewBook({ title: '', author: '', category: '', quantity: 1 });
      setShowAddForm(false);
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this book?')) {
      await api.deleteBook(id);
      fetchBooks();
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Library Catalog</h2>
        {user.role === 'admin' && (
          <button className="btn" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : 'Add New Book'}
          </button>
        )}
      </div>

      {showAddForm && (
        <div className="stat-card" style={{ margin: '1rem 0', backgroundColor: '#F9FAFB' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Add a New Book</h3>
          <form onSubmit={handleAddBook} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label>Title</label>
              <input type="text" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Author</label>
              <input type="text" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input type="number" min="1" value={newBook.quantity} onChange={e => setNewBook({...newBook, quantity: parseInt(e.target.value)})} required />
            </div>
            <button type="submit" className="btn" style={{ gridColumn: 'span 2', backgroundColor: '#10B981' }}>Save Book</button>
          </form>
        </div>
      )}

      <div style={{ margin: '1rem 0' }}>
        <input 
          type="text" 
          placeholder="Search books by title..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '0.5rem', width: '300px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Available Qty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No books found.</td></tr>
          ) : (
            books.map(book => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>{book.quantity}</td>
                <td className="action-buttons">
                  {user.role === 'admin' ? (
                    <>
                      <button className="btn">Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(book._id)}>Delete</button>
                    </>
                  ) : (
                    book.quantity > 0 ? (
                      <button className="btn" style={{ backgroundColor: '#10B981' }} onClick={() => handleRequest(book._id)}>Request</button>
                    ) : (
                      <span>Out of stock</span>
                    )
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
