const mongoose = require("mongoose");

const mongoURL = "mongodb://localhost:27017/gofood";
const mongoDB = async () => {
  try {
    // Connect without a callback
    await mongoose.connect(mongoURL, {
      // useNewUrlParser: true, // No longer needed in Mongoose 7+
      // useUnifiedTopology: true // No longer needed in Mongoose 7+
    });
    console.log("MongoDB Connected!");
    const fetched_data = mongoose.connection.db.collection("sample");

    fetched_data.find({}).toArray(async function (err, data) {
      if (err) console.log(err);
      else console.log();
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit process with failure
  }
};
module.exports = mongoDB;
