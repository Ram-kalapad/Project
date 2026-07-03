const mongoose = require('mongoose');

const issuedBookSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true,
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true,
  },
  issueDate: {
    type: Date,
  },
  returnDate: {
    type: Date,
  },
  requestDate: {
    type: Date,
    default: Date.now,
  },
  dueDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['pending', 'issued', 'rejected', 'returned'],
    default: 'pending'
  },
  finePaid: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('IssuedBook', issuedBookSchema);
