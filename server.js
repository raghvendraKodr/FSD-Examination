const express = require("express");
const app = express();

app.use(express.json());

// Import login route
const authRoutes = require("./routes/auth");
app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
