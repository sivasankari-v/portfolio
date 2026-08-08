
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  link: { type: String },
  tech: { type: [String] }, // <-- String kitta [String] nu array aakidu
  createdAt: { type: Date, default: Date.now } // idhuvum add pannikalam
});

module.exports = mongoose.model('Project', projectSchema);