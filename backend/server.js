const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Contact = require('./models/Contact'); 
const Project = require('./models/Project');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json()); 

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected ✅'))
.catch(err => console.log('MongoDB Error: ', err));

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 1. PROJECTS API
app.post("/api/projects", async (req, res) => {
  try {
    const project = new Project(req.body);
    const savedProject = await project.save();
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. CONTACT API  👈👈 IDHA THA ADD PANNANUM
app.post("/api/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    const savedContact = await contact.save();
    res.status(201).json({ message: "Message sent successfully! ✅" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// SERVER START
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});