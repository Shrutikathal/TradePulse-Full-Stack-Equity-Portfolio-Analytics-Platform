const mongoose = require("mongoose");

const uri = process.env.MONGO_URL;

mongoose
  .connect(uri)
  .then(() => {
    console.log("MongoDB connection successful!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection failed:");
    console.error(err);
    process.exit(1);
  });