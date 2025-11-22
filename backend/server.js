const express = require("express");
const app = express();
require("dotenv").config();

const userRoute = require("./routes/user");
const adminRoute = require("./routes/admin");
const connectDB = require("./db/connectDB");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/admin", adminRoute);
app.use("/user", userRoute);

// Connect DB
connectDB();

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 ");
});
