const express = require("express");
const router = express.Router();
const userController=require("../controller/userController")

router.get("/login", (req, res) => {
  res.send("hiiii");
});

router.post("/register", userController.register);

module.exports = router;
