const mongoose = require('mongoose');
require('dotenv').config();
const Book = require('./models/Book');

// Use the exact URI from your server.js if it's not in .env yet
const MONGO_URI = process.env.MONGO_URI || 'mongodb://shrived:db123%4012@ac-qjuwngv-shard-00-00.lhedids.mongodb.net:27017,ac-qjuwngv-shard-00-01.lhedids.mongodb.net:27017,ac-qjuwngv-shard-00-02.lhedids.mongodb.net:27017/library_management_system?ssl=true&replicaSet=atlas-10vkkd-shard-0&authSource=admin&retryWrites=true&w=majority';

const booksToSeed = [
  { title: "Clean Code", author: "Robert C. Martin", category: "Technology", quantity: 5 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Technology", quantity: 3 },
  { title: "Design Patterns", author: "Erich Gamma", category: "Technology", quantity: 2 },
  { title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Technology", quantity: 4 },
  { title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell", category: "Technology", quantity: 3 },
  
  { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", quantity: 4 },
  { title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", quantity: 3 },
  { title: "Cosmos", author: "Carl Sagan", category: "Science", quantity: 5 },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "Science", quantity: 6 },
  
  { title: "1984", author: "George Orwell", category: "Fiction", quantity: 10 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", quantity: 8 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", quantity: 7 },
  { title: "Pride and Prejudice", author: "Jane Austen", category: "Fiction", quantity: 5 },
  { title: "Dune", author: "Frank Herbert", category: "Fiction", quantity: 4 },
  
  { title: "The Art of War", author: "Sun Tzu", category: "History", quantity: 6 },
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", quantity: 3 },
  { title: "The Diary of a Young Girl", author: "Anne Frank", category: "History", quantity: 5 },
  
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Psychology", quantity: 4 },
  { title: "Atomic Habits", author: "James Clear", category: "Psychology", quantity: 8 },
  { title: "The Power of Habit", author: "Charles Duhigg", category: "Psychology", quantity: 5 }
];

async function seedDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    
    console.log("Clearing old books...");
    // Optional: await Book.deleteMany({}); // We won't clear existing books so user's manual adds stay
    
    console.log("Inserting 20 new books...");
    await Book.insertMany(booksToSeed);
    
    console.log("Successfully seeded 20 books!");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding database:", err);
    process.exit(1);
  }
}

seedDatabase();
