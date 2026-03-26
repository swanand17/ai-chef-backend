import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import recipeRoutes from './routes/recipeRoutes.js';

dotenv.config();

const app = express();
// app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;

app.use('/api/recipes', recipeRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the AI Chef API!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});