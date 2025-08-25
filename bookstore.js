
import mongoose from 'mongoose'


async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/bookstoreDB", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed", err);
  }
}


const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  price: Number,
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);


async function runCRUD() {
  
  const newBook = new Book({
    title: " The Gitanjali",
    author: "Rabindranath Tagore",
    price: 2999
  });
  await newBook.save();
  console.log("Book Added:", newBook);

 
  const books = await Book.find();
  console.log("All Books:", books);

  const book = await Book.findOne({ title: "The Great Gatsby" });
  console.log("Found Book:", book);


  const updated = await Book.findOneAndUpdate(
    { title: "The  Githanjali" },
    { price: 399 },
    { new: true }
  );
  console.log("Updated Price:", updated);
}


(async () => {
  await connectDB();
  await runCRUD();
  mongoose.connection.close();
})();
