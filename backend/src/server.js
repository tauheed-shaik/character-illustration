require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { connectDB } = require('./config/db');

const app = express();
app.use(helmet());
app.use(express.json({ limit: '3mb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN || true, credentials: true }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 60 * 1000, limit: 200 }));

app.get('/', (req, res) => res.send('Procedural Character Platform API'));

// Public Routes
app.post('/api/free/generate', require('./controllers/aiController').generateImageStream);
app.get('/api/free/models', require('./controllers/aiController').getModels);
app.get('/api/free/stats', require('./controllers/aiController').getStats);

// Protected Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/designs', require('./routes/designRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
}).catch(e => {
  console.error('❌ DB error', e.message);
  process.exit(1);
});
