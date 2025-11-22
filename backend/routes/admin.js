const express = require("express");
const router = express.Router();

router.get("/login", (req, res) => {
  res.send("Admin route working");
});

module.exports = router;   // VERY IMPORTANT
