import { connectDB } from "../../lib/db";
import User from "../../../models/User";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const { name, email, password } =
      body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return Response.json(
        {
          message:
            "User already exists",
        },
        { status: 400 }
      );
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    return Response.json(
      {
        message:
          "User registered successfully",
        user,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        message:
          "Registration failed",
      },
      { status: 500 }
    );
  }
}