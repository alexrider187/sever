import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import helmet from 'helmet';

import authRoutes from './src/routes/authRoutes.js';
import eventRoutes from './src/routes/eventRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(helmet());

app.get('/', ( req, res) => {
  res.send( 'Hello welcome to event manager app! 🎉');
});

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

export default app;