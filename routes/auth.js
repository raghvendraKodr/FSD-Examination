const express = require("express");
const router = express.Router();

const user = {
  username: "admin",
  password: "1234"
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    return res.json({
      success: true,
      message: "Login successful!"
    });
  }

  res.json({
    success: false,
    message: "Invalid credentials"
  });
});

module.exports = router;
