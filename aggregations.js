const Book = require("./book");

// Average pageCount for "Fantasy"
async function avg_pagecount_for_fantasy() {
  const result = await Book.aggregate([
    { $match: { genres: "Fantasy", pageCount: { $type: "number" } } },
    { $group: { _id: null, avgPageCount: { $avg: "$pageCount" } } },
  ]);
  return result[0]?.avgPageCount ?? null;
}

// Author with the most books
async function author_with_most_books() {
  const result = await Book.aggregate([
    { $unwind: "$authors" },
    { $group: { _id: "$authors", bookCount: { $sum: 1 } } },
    { $sort: { bookCount: -1 } },
    { $limit: 1 },
  ]);
  return result[0] ?? null;
}

// Average averageRating for books published after 2010
async function avg_rating_after_2010() {
  const result = await Book.aggregate([
    { $match: { publicationYear: { $gt: 2010 }, averageRating: { $type: "number" } } },
    { $group: { _id: null, avgRating: { $avg: "$averageRating" } } },
  ]);
  return result[0]?.avgRating ?? null;
}

module.exports = {
  avg_pagecount_for_fantasy,
  author_with_most_books,
  avg_rating_after_2010,
};
