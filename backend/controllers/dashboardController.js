const Book = require('../models/Book');
const Member = require('../models/Member');
const IssuedBook = require('../models/IssuedBook');

exports.getStats = async (req, res) => {
  try {
    const totalBooksCount = await Book.countDocuments();
    const totalMembersCount = await Member.countDocuments();
    
    // Total distinct books issued
    const issuedBooksCount = await IssuedBook.countDocuments({ status: 'issued' });
    
    // Books available = sum of all book quantities
    const books = await Book.find();
    let booksAvailable = 0;
    books.forEach(book => {
      booksAvailable += book.quantity;
    });

    res.json({
      totalBooks: totalBooksCount,
      totalMembers: totalMembersCount,
      booksIssued: issuedBooksCount,
      booksAvailable: booksAvailable
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
