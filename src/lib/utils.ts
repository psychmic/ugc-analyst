import mongoose from "mongoose";

const connection = {
  isConnected: mongoose.ConnectionStates.uninitialized
}

const connectToDb = async () => {
  try {
    if (connection.isConnected === mongoose.ConnectionStates.connected) {
      console.log('Using existing connection');
      return;
    }
    const db = await mongoose.connect(process.env.MONGODB_URI as string);
    connection.isConnected = db.connections[0].readyState;
  } catch (error) {
    console.log(error);
    throw new Error('Error connected to database.')
  }
}

export { connectToDb }