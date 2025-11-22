const User = require("../models/User");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check existing user
    const user = await User.findOne({ email });
    if (user) {
      return res.render("user/register", { message: "User already exists" });
    }

    // Create new user
    const newUser = new User({
      email,
      password,
    });

    await newUser.save();

    return res.render("user/login", { message: "Saved successfully" });
  } catch (error) {
    console.error(error);
return res.json({ message: "Saved successfully" });
  }
};

module.exports = { register };
