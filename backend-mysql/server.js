// 1. Import zigomba kuza hejuru y'ibindi byose
import express from 'express';
import cors from 'cors';
import { env } from './src/config/env.js';
import pool from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import paymentRoutes from './src/routes/paymentRoutes.js';
import studentRoutes from './src/routes/studentRoutes.js';
import reportRoutes from './src/routes/reportRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
// IYI NDO MBATSI: Ituma backend isoma amakuru ava muri Form ya Frontend
app.use(express.urlencoded({ extended: true }));

// Request Logger - Ibi bigufasha kureba niba request yageze kuri server
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/reports', reportRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'UP', database: 'Connected' });
});

// Database connection initialization with error handling
const initializeDatabase = async () => {
  try {
    // Attempt to get a connection to verify credentials and availability
    const connection = await pool.getConnection();
    console.log(`[Database] Connected successfully to MySQL (${env.dbName})`);
    connection.release();
  } catch (error) {
    console.error('[Database] Connection failed!');
    console.error(`- Host: ${env.dbHost}`);
    console.error(`- User: ${env.dbUser}`);
    console.error(`- Database: ${env.dbName}`);
    console.error(`- Error: ${error.message}`);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n[Tip] Check your .env file. Ensure DB_USER and DB_PASSWORD are correct for your local MySQL instance.');
    }
    
    process.exit(1); // Terminate process if database is unreachable
  }
};

initializeDatabase();

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Gufata imihanda itazwi (404) mu buryo bwa JSON
app.use((req, res) => {
  res.status(404).json({ 
    message: `Aho ushaka kujya (Route) ${req.method} ${req.url} ntiboneka kuri iyi server`,
    error: 'Not Found'
  });
});

app.listen(env.port, () => {
  console.log(`[Server] MySQL Backend is running on port ${env.port}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n[Server Error] Port ${env.port} is already in use.`);
    console.error(`Tip: Use a different PORT in your .env file or kill the process using this port.\n`);
    process.exit(1);
  }
  throw err;
});