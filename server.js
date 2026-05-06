// Load environment variables
require("dotenv").config();

// Imports
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// App setup
const app = express();

app.use(cors());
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
  name: String,
  email: String,
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Contact = mongoose.model("Contact", ContactSchema);

// ==========================
// TEMP PROJECT DATA (will move to DB later)
// ==========================
const ProjectSchema = new mongoose.Schema({
  title: String,
  desc: String,
  live: String,   //  live demo link
  code: String,   //  github repo link
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Project = mongoose.model("Project", ProjectSchema);

// ==========================
// ROUTES
// ==========================

// GET projects (FROM DATABASE)
app.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// POST contact (SAVE TO DB)
app.post("/contact", async (req, res) => {
  try {
    const newMessage = new Contact(req.body);
    await newMessage.save();

    console.log("Saved to DB");

    res.json({ message: "Message saved successfully" });
  } catch (err) {
    console.log("Error saving:", err);
    res.status(500).json({ error: "Failed to save" });
  }
});

// POST project (ADD PROJECT)
app.post("/projects", async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();

    res.json({ message: "Project added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to add project" });
  }
});

// ==========================
// START SERVER
// ==========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});