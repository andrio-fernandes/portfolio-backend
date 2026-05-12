// Load environment variables
require("dotenv").config();

// Imports
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// App setup
const app = express();

// Middleware
app.use(cors({
  origin: "https://andrio-fernandes.github.io/portfolio/"
}));

app.use(express.json());

// ==========================
// CONNECT MONGODB
// ==========================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

// ==========================
// SCHEMA (Contact Form)
// ==========================
const ContactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  message: {
    type: String,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});
const Contact = mongoose.model("Contact", ContactSchema);

// ==========================
// ROOT ROUTE
// ==========================
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running");
});

// ==========================
// CONTACT ROUTE
// ==========================
app.post("/contact", async (req, res) => {

  try {

    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }

    // Save message
    const newMessage = new Contact({
      name,
      email,
      message
    });

    await newMessage.save();

    console.log("Saved to DB");

    res.json({
      message: "Message saved successfully"
    });

  } catch (err) {

    console.log("Error saving:", err);

    res.status(500).json({
      error: "Failed to save message"
    });

  }

});

// ==========================
// START SERVER
// ==========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});