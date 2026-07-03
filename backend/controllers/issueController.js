const IssuedBook = require('../models/IssuedBook');
const Book = require('../models/Book');
const Log = require('../models/Log');

exports.requestIssue = async (req, res) => {
  try {
    const { memberId, bookId } = req.body;
    const newIssue = new IssuedBook({ memberId, bookId, status: 'pending' });
    await newIssue.save();
    await Log.create({ action: 'Book Requested', details: `Member ${memberId} requested book ${bookId}` });
    res.status(201).json(newIssue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getIssuedBooks = async (req, res) => {
  try {
    const issues = await IssuedBook.find().populate('memberId').populate('bookId');
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.approveIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const issue = await IssuedBook.findById(id);
    if (!issue || issue.status !== 'pending') return res.status(400).json({ error: 'Invalid issue' });

    const book = await Book.findById(issue.bookId);
    if (!book || book.quantity <= 0) return res.status(400).json({ error: 'Book out of stock' });

    book.quantity -= 1;
    await book.save();

    issue.status = 'issued';
    issue.issueDate = new Date();
    
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    issue.dueDate = dueDate;

    await issue.save();
    await Log.create({ action: 'Issue Approved', details: `Approved issue ${id}` });
    
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.rejectIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const issue = await IssuedBook.findByIdAndUpdate(id, { status: 'rejected' }, { new: true });
    await Log.create({ action: 'Issue Rejected', details: `Rejected issue ${id}` });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { fineAmount } = req.body;

    const issue = await IssuedBook.findById(id);
    if (!issue || issue.status !== 'issued') return res.status(400).json({ error: 'Invalid record' });

    issue.status = 'returned';
    issue.returnDate = new Date();
    const parsedFine = parseInt(fineAmount);
    issue.finePaid = isNaN(parsedFine) ? 0 : parsedFine;
    await issue.save();

    const book = await Book.findById(issue.bookId);
    if (book) {
      book.quantity += 1;
      await book.save();
    }
    await Log.create({ action: 'Book Returned', details: `Returned issue ${id} with fine ₹${issue.finePaid}` });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
