import mongoose from "mongoose";
import dns from "dns";

dns.setDefaultResultOrder(
  "ipv4first"
);

export async function connectDB() {
  try {
    if (
      mongoose.connections[0]
        .readyState
    ) {
      return;
    }

    await mongoose.connect(
      process.env.DATABASE_URL
    );

    console.log(
      "MongoDB Connected"
    );
  } catch (error) {
    console.log(
      "DB Error:",
      error
    );

    throw error;
  }
}