# MongoDB Schema Design – Book Catalog Application

## Overview

This application uses MongoDB, a document-oriented NoSQL database, to store and manage information about books. The schema is designed to be flexible, easy to query, and well-suited for semi-structured data such as books, which often contain multiple authors, genres, and optional metadata.

All book records are stored in a single collection called **'books'**.

---

## Collection: 'books'

Each document in the 'books' collection represents a single book.

### Document Structure

```json
{
  "title": "The Lord of the Rings",
  "authors": ["J.R.R. Tolkien"],
  "isbn": "978-0547928227",
  "publicationYear": 1954,
  "genres": ["Fantasy", "Adventure"],
  "description": "Epic high-fantasy novel...",
  "pageCount": 1216,
  "averageRating": 4.5,
  "numberOfRatings": 1500,
  "createdAt": "2025-12-18T12:00:00Z",
  "updatedAt": "2025-12-18T12:00:00Z"
}
