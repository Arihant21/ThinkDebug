import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from 'mongoose';
dotenv.config();

import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});