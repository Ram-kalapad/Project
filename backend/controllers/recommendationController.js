const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');

exports.getRecommendations = async (req, res) => {
    try {
        const { memberId } = req.params;
        
        // 1. Find all books this member has interacted with
        const memberIssues = await IssuedBook.find({ memberId }).populate('bookId');
        
        if (memberIssues.length === 0) {
            return res.json([]);
        }

        // 2. Extract unique categories from their history
        const borrowedBookIds = memberIssues.map(i => i.bookId ? i.bookId._id.toString() : null).filter(id => id);
        const categories = [...new Set(memberIssues.map(i => i.bookId ? i.bookId.category : null).filter(c => c))];

        // 3. Find other books in these categories they haven't borrowed yet
        const recommendations = await Book.find({
            category: { $in: categories },
            _id: { $nin: borrowedBookIds },
            quantity: { $gt: 0 }
        }).limit(5);

        res.json(recommendations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
