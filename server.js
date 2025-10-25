require('dotenv').config();
const express = require('express');
const fileRoutes = require('./routes/file');

const app = express();
app.use(express.json());

// Routes
app.use('/api/files', fileRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
