require('dotenv').config({ path: __dirname + '/../.env' }); // Ensure it picks up from backend root

const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 3002;

const startServer = async () => {
  try {
    // 1. Establish Database Connection (non-blocking for app listen)
    await connectDB();

    // 2. Start Express Server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
