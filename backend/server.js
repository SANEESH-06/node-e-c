const express = require("express");
const app = express();
require("dotenv").config();
const session = require("express-session");
const nocache = require("nocache");
const cors = require("cors");

const userRoute = require("./routes/user");
const adminRoute = require("./routes/admin");
const connectDB = require("./db/connectDB");

// CORS
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],
    credentials: true,
  })
);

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
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  })
);

// ROUTES
app.use("/admin", adminRoute);
app.use("/user", userRoute);

// CONNECT DB
connectDB();

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
