// deleteCustomer.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User"); // path to your User model

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

// Change this email to the customer you want to delete
const targetEmail = "omerrrjuttt@gmail.com";

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const user = await User.findOne({ email: targetEmail });

    if (!user) {
      console.log("No user found with email:", targetEmail);
    } else {
      await User.deleteOne({ email: targetEmail });
      console.log("Deleted user:", targetEmail);
    }

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
