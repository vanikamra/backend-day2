const mongoose = require("mongoose");
require("dotenv").config();

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  // Create a text index on the title field
  const db = mongoose.connection.db;
  const books = db.collection("books");

  const result = await books.createIndex({ title: "text" });
  console.log("Created text index:", result);

  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
