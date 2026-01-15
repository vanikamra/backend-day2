const Book = require("./book");

async function create_book(book_data) {
  return Book.create(book_data);
}

async function get_book_by_isbn(isbn) {
  return Book.findOne({ isbn });
}

async function get_book_by_title(title) {
  return Book.findOne({ title });
}

async function update_book(isbn, updates) {
  return Book.findOneAndUpdate({ isbn }, updates, { new: true });
}

async function delete_book(isbn) {
  return Book.findOneAndDelete({ isbn });
}

module.exports = {
  create_book,
  get_book_by_isbn,
  get_book_by_title,
  update_book,
  delete_book,
};
