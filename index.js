const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');

const userRoutes = require('./routes/userRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const messageRoutes = require('./routes/messageRoutes');


require('dotenv').config();

dotenv.config();


const app = express();
connectDB(); // Connect to MongoDB Atlas
app.use(express.json());

// Mount routes
app.use('/api/users', userRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/messages', messageRoutes);


// Basic health route
app.get('/', (req, res) => res.json({ ok: true, message: 'API is running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

