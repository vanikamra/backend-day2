const { connectDB } = require("./db");
const crud = require("./crud");
const queries = require("./queries");
const aggs = require("./aggregations");

async function run() {
  await connectDB();

  // CRUD demo
  const created = await crud.create_book({
    title: "Demo Book",
    authors: ["Demo Author"],
    isbn: "978-DEMO-0001",
    publicationYear: 2020,
    genres: ["Science Fiction"],
    pageCount: 250,
    averageRating: 4.2,
    numberOfRatings: 10,
  });
  console.log("Created:", created.title);

  const byIsbn = await crud.get_book_by_isbn("978-DEMO-0001");
  console.log("Get by ISBN:", byIsbn?.title);

  const updated = await crud.update_book("978-DEMO-0001", { averageRating: 4.6 });
  console.log("Updated rating:", updated?.averageRating);

  const deleted = await crud.delete_book("978-DEMO-0001");
  console.log("Deleted:", deleted?.isbn);

  // Query demo
  console.log("Rowling:", (await queries.find_books_by_author("J.K. Rowling")).length);
  console.log("Sci-Fi:", (await queries.find_books_by_genre("Science Fiction")).length);
  console.log("1990-2000:", (await queries.find_books_by_year_range(1990, 2000)).length);
  console.log("Top10:", (await queries.top_10_highest_rated()).map(b => b.title));
  console.log("Magic in title:", (await queries.find_books_with_magic_in_title()).length);

  // Aggregations
  console.log("Avg Fantasy pageCount:", await aggs.avg_pagecount_for_fantasy());
  console.log("Top author:", await aggs.author_with_most_books());
  console.log("Avg rating after 2010:", await aggs.avg_rating_after_2010());

  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
