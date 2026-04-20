const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const projectRoutes = require('./routes/projectRoutes');

dotenv.config();

const app = express();

// Middleware to let the server understand JSON (important for APIs)
app.use(express.json());
app.use('/api/projects', projectRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected! 🚀"))
    .catch((err) => console.log("Database connection error: ", err));

app.get('/', (req, res) => {
    res.send('Hackmate API is running and connected...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
