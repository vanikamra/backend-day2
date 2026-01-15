const Book = require("./book");

// Find all books by "J.K. Rowling".
async function find_books_by_author(authorName) {
  return Book.find({ authors: authorName });
}

// Find all "Science Fiction" books.
async function find_books_by_genre(genre) {
  return Book.find({ genres: genre });
}

// Find all books published between 1990 and 2000.
async function find_books_by_year_range(start, end) {
  return Book.find({ publicationYear: { $gte: start, $lte: end } });
}

// Find the top 10 highest-rated books (sorted by averageRating).
async function top_10_highest_rated() {
  return Book.find({})
    .sort({ averageRating: -1 })
    .limit(10);
}

// Find all books with "Magic" in the title.
async function find_books_with_magic_in_title() {
  
  return Book.find({ $text: { $search: "Magic" } });


}

module.exports = {
  find_books_by_author,
  find_books_by_genre,
  find_books_by_year_range,
  top_10_highest_rated,
  find_books_with_magic_in_title,
};
