const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    authors: { type: [String], required: true },
    isbn: { type: String, required: true, unique: true, trim: true },
    publicationYear: { type: Number, required: true },
    genres: { type: [String], required: true },
    description: { type: String, default: "" },
    pageCount: { type: Number, min: 1 },
    averageRating: { type: Number, min: 0, max: 5 },
    numberOfRatings: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);


//indexes to find books faster based on common queries
BookSchema.index({ authors: 1 }); //find all books by a specific author
BookSchema.index({ genres: 1 }); //find all books in a specific genre
BookSchema.index({ publicationYear: 1 }); //find all books published in a specific year
BookSchema.index({ averageRating: -1 }); //find all books sorted by highest rating
BookSchema.index({ title: "text" }); //full-text search on book titles

module.exports = mongoose.model("Book", BookSchema);
