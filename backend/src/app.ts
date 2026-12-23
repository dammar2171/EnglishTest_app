import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import config from './config/config.js';
import errorHandler from './middleware/errorHandler.js';

// import routes
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(cors({
  origin: config.clientUrl,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true,
}));
app.use(helmet());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.send('Api health is good!');
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users',userRoutes);

app.use(errorHandler);

export default app;
