import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use('/api/tasks', taskRoutes);
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
    res.send('Task Manager API is running smoothly...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running safely on port ${PORT}`));