const mongoose = require('mongoose');
let connectionPromise = null;
async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;
  if (!mongoURI) throw new Error('MONGODB_URI is missing. Add it to Vercel Environment Variables.');
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connectionPromise) return connectionPromise;
  mongoose.set('bufferCommands', false);
  connectionPromise = mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 15000, connectTimeoutMS: 15000,
    maxPoolSize: 5, minPoolSize: 0, maxIdleTimeMS: 10000, retryWrites: true
  }).then(() => { console.log('MongoDB connected successfully.'); return mongoose.connection; })
    .catch(error => { connectionPromise = null; throw error; });
  return connectionPromise;
}
module.exports = connectDB;
