const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true },
  lastname:  { type: String, required: true, trim: true },
  email:     { type: String, required: true, trim: true, lowercase: true, match: /^\S+@\S+\.\S+$/ }
}, {
  timestamps: { createdAt: 'created', updatedAt: 'updated' }
});

module.exports = mongoose.model('Contact', ContactSchema);
