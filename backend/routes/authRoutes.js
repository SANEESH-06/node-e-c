// const router = require("express").Router();
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // Generate Tokens
// function generateAccessToken(user) {
//   return jwt.sign(user, "ACCESS_SECRET", { expiresIn: "15m" });
// }

// function generateRefreshToken(user) {
//   return jwt.sign(user, "REFRESH_SECRET", { expiresIn: "7d" });
// }

// // REGISTER
// router.post("/register", async (req, res) => {
//   try {
//     const hashed = await bcrypt.hash(req.body.password, 10);

//     await User.create({
//       name: req.body.name,
//       email: req.body.email,
//       password: hashed,
//     });

//     res.json({ message: "User registered successfully" });
//   } catch (err) {
//     res.status(500).json({ msg: "Error", error: err });
//   }
// });

// // LOGIN
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ msg: "User not found" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ msg: "Invalid password" });

//     const payload = { id: user._id, email: user.email };

//     const accessToken = generateAccessToken(payload);
//     const refreshToken = generateRefreshToken(payload);

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: false,       
//       sameSite: "strict",
//       path: "/",          
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     res.json({ accessToken,refreshToken});
//   } catch (err) {
//     res.status(500).json({ msg: "Error", error: err });
//   }
// });

// // REFRESH TOKEN
// router.post("/refresh", (req, res) => {
//   const token = req.cookies.refreshToken;

//   if (!token) return res.status(401).json({ msg: "No refresh token" });

//   jwt.verify(token, "REFRESH_SECRET", (err, user) => {
//     if (err) return res.status(403).json({ msg: "Invalid refresh token" });

//     const newAccessToken = generateAccessToken({
//       id: user.id,
//       email: user.email,
//     });

//     res.json({ accessToken: newAccessToken });
//   });
// });

// // LOGOUT
// router.post("/logout", (req, res) => {
//   res.clearCookie("refreshToken", {
//     path: "/",
//   });
//   res.json({ msg: "Logged out" });
// });

// module.exports = router;
