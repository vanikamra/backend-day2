const { connectDB } = require("./db");
const Book = require("./book");

function makeBooks() {
  const base = [
    { title: "Magic Academy", authors: ["J.K. Star"], genres: ["Fantasy"], publicationYear: 2012 },
    { title: "Deep Space Drift", authors: ["Ava Orion"], genres: ["Science Fiction"], publicationYear: 1997 },
    { title: "Courtroom Logic", authors: ["Nina Kent"], genres: ["Nonfiction"], publicationYear: 2005 },
  ];

  const books = [];
  for (let i = 1; i <= 55; i++) {
    const pick = base[i % base.length];
    books.push({
      title: `${pick.title} #${i}`,
      authors: pick.authors,
      isbn: `978-000000${String(i).padStart(4, "0")}`, //unique ISBN
      publicationYear: pick.publicationYear + (i % 10),
      genres: pick.genres,
      description: `Sample description for ${pick.title} #${i}`, 
      pageCount: 100 + i * 10,
      averageRating: Number(((i % 50) / 10).toFixed(1)), 
      numberOfRatings: 10 + i,
    });
  }

  // Add at least one real JK Rowling book
  books.push({
    title: "Harry Potter and the Sorcerer's Stone",
    authors: ["J.K. Rowling"],
    isbn: "978-0439708180",
    publicationYear: 1997,
    genres: ["Fantasy", "Adventure"],
    description: "A young wizard's journey begins.",
    pageCount: 309,
    averageRating: 4.8,
    numberOfRatings: 5000,
  });

  return books;
}

async function run() {
  await connectDB();
  await Book.deleteMany({});
  const books = makeBooks();
  const result = await Book.insertMany(books);
  console.log(`Inserted ${result.length} books`);
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
