// const jwt = require("jsonwebtoken");

// function auth(req, res, next) {
//   const header = req.headers.authorization;
//   if (!header) return res.status(401).json({ msg: "No token" });

//   const token = header.split(" ")[1];

//   jwt.verify(token, "ACCESS_SECRET", (err, user) => {
//     if (err) return res.status(403).json({ msg: "Token expired" });

//     req.user = user;
//     next();
//   });
// }

// module.exports = auth;
