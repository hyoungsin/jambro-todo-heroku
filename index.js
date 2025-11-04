const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const todosRouter = require('./routes/todos');
app.use('/api/todos', todosRouter);

// Health check
app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

// Root
app.get('/', (req, res) => {
	res.send('Jambro Todo Backend is running');
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jambro';

mongoose
	.connect(MONGODB_URI)
	.then(() => {
		console.log('연결성공');
		app.listen(PORT, () => {
			console.log(`Server listening on port ${PORT}`);
		});
	})
	.catch((err) => {
		console.error('MongoDB 연결 실패:', err && err.message ? err.message : err);
		process.exit(1);
	});
