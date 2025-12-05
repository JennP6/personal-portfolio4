const Contact = require('../models/contact.model');

exports.getAll = async (req, res, next) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    console.log('POST /api/contacts body:', req.body); 
    const contact = new Contact(req.body);
    await contact.save();
    console.log('Contact saved:', contact);
    res.status(201).json(contact);
  } catch (err) { 
    console.error('Error saving contact:', err);
    next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json({ message: 'Contact removed' });
  } catch (err) { next(err); }
};

exports.deleteAll = async (req, res, next) => {
  try {
    await Contact.deleteMany({});
    res.json({ message: 'All contacts removed' });
  } catch (err) { next(err); }
};
