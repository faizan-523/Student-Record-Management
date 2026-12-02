import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (uri && uri.includes('localhost')) {
      try {
        const ipv4Uri = uri.replace('localhost', '127.0.0.1');
        const conn = await mongoose.connect(ipv4Uri);
        console.log(`MongoDB Connected (IPv4 fallback): ${conn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.error(`Error connecting to MongoDB: ${fallbackError.message}`);
        process.exit(1);
      }
    }
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
