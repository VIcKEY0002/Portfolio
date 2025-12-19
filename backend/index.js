require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

async function start() {
	const mongoUri = process.env.MONGODB_URI;
	if (mongoUri) {
		try {
			await mongoose.connect(mongoUri);
			console.log('Connected to MongoDB');
		} catch (err) {
			console.error('MongoDB connection error:', err);
		}
	} else {
		console.log('MONGODB_URI not set. Running without DB. Set MONGODB_URI in .env to enable DB.');
	}

	// health check
	app.get('/health', (req, res) => res.json({ status: 'ok' }));

	// API routes
	app.use('/api/users', userRoutes);

	app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start();

