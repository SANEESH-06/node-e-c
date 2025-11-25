const express = require("express");
const router = express.Router();
const userController=require("../controller/userController")
const paymentController=require("../controller/paymentController")

router.post("/register", userController.register);
router.post("/login",userController.login );
router.post("/create-order", paymentController.create);
router.post("/verify", paymentController.verify);



module.exports = router;
