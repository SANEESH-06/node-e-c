const express = require("express");
const app = express();
require("dotenv").config();
const session = require("express-session");
const nocache = require("nocache");

const userRoute = require("./routes/user");
const adminRoute = require("./routes/admin");
const connectDB = require("./db/connectDB");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(nocache());
app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 100 * 60 * 24,
    },
  })
);

// Routes
app.use("/admin", adminRoute);
app.use("/user", userRoute);

// Connect DB
connectDB();

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 ");
});
