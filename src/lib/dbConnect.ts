import { connect } from "http2";
import mongoose from "mongoose";
import { deflate } from "zlib";

type ConnectObject = {
    isConnected?: number
}

const connection: ConnectObject = {}

async function dbConnect(): Promise<void> {
    if (connection.isConnected) {
        console.log("Already connected to database");
        return
    }

    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || '', {})

        connection.isConnected = db.connections[0].readyState

        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("Database connection failed", error);

        process.exit(1)
    }
}

export default dbConnect;