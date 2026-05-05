
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();        // VERY IMPORTANT
connectDB();            // VERY IMPORTANT

const app = express();
app.use(express.json());

const authRoutes = require("./routes/authroutes");

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});

const protect = require("./middleware/authmiddleware");

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "You accessed protected route",
    user: req.user
  });
});


app.post("/debug", (req, res) => {
  res.send("DEBUG WORKING");
});