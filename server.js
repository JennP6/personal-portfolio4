require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./backend/config/db');
const contactRoutes = require('./backend/routes/contact.routes');
const userRoutes = require('./backend/routes/user.routes');
const authRoutes = require('./backend/routes/auth.routes');
const errorHandler = require('./backend/middleware/error.middleware');


const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/PDFs', express.static(path.join(__dirname, 'PDFs')));

app.use('/api/auth', authRoutes);

app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

// Commented out temporarily because React frontend is in 'frontend/public/index.html'
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'index.html'));
// });

app.get('/', (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
