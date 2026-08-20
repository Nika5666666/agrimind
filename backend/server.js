const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = async () => {
  const conn = require('./config/db');
  await conn();
};

// Load env variables
dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Body Parser Middleware
app.use(express.json());

// Enable CORS for frontend integration
app.use(cors({
  origin: '*', // For demo purposes; in production, lock this down
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Basic test route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AgriMind API is running smoothly' });
});

// Mount Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));

// Serve frontend static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));
  
  // Any route that is not an API route serves the React app
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
  });
}

// Global 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Resource not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  const reset = "\x1b[0m";
  const cyan = "\x1b[36m";
  const green = "\x1b[32m";
  const yellow = "\x1b[33m";
  const magenta = "\x1b[35m";
  
  console.log(`\n${cyan}    ___ളളള___    ${green}=========================================${reset}`);
  console.log(`${cyan}   /        \\   ${green}      A G R I M I N D   A P I       ${reset}`);
  console.log(`${cyan}  |  ^    ^  |  ${green}=========================================${reset}`);
  console.log(`${cyan}  |  \\____/  |  ${yellow}  Status: ${green}Online 🚀${reset}`);
  console.log(`${cyan}   \\________/   ${yellow}  Mode:   ${magenta}${process.env.NODE_ENV || 'development'}${reset}`);
  console.log(`${cyan}                ${yellow}  Port:   ${magenta}${PORT}${reset}`);
  console.log(`\n${reset}`);
});
process.on('unhandledRejection', (err, promise) => {
  console.log(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
