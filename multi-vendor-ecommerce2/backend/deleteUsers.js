const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/user"); // make sure the filename matches exactly

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

async function deleteUsers() {
  try {
    const result = await User.deleteMany({});
    console.log("All users deleted:", result.deletedCount);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

deleteUsers();
