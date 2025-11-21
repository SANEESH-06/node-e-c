const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

// MIDDLEWARES ----

// CORS (VERY IMPORTANT for sending refreshToken cookie)
app.use(
  cors({
    origin: "http://localhost:3000",  // frontend URL
    credentials: true,                // allow cookies
  })
);

// Parse JSON
app.use(express.json());

// Parse Cookies (MUST HAVE)
app.use(cookieParser());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running ..........");
});

// ROUTES ----
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// CONNECT DB ----
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// START SERVER ----
app.listen(5000, () => console.log("Server running on port 5000"));
