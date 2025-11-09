import mongoose from 'mongoose';
import config from './config';
import logger from './logger';

const mongoUri = config.mongoDb.uri;

/**
 * Establish connection to MongoDB using Mongoose.
 * Includes retry logic and graceful shutdown handling.
 */
const connectDB = async (): Promise<void> => {
  try {
    if (!mongoUri) {
      throw new Error('MongoDB URI is not defined in environment variables.');
    }

    const mongooseOptions: mongoose.ConnectOptions = {
      autoIndex: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // Use IPv4
    };

    await mongoose.connect(mongoUri, mongooseOptions);
    logger.info(`✅ MongoDB connected successfully at ${mongoose.connection.host}`);

    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️ MongoDB disconnected. Attempting to reconnect...');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed due to app termination');
      process.exit(0);
    });
  } catch (error) {
    logger.error('❌ Unable to connect to MongoDB:', error);
    setTimeout(connectDB, 5000); 
  }
};

export default connectDB;
